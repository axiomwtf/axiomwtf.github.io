/*
 * Paint splats, as a dot matrix. One canvas per splat, drawn from a clock and never
 * from scroll position. A splat bursts from an impact point with ragged fingers,
 * throws droplets ahead of itself and floods the stage in three layers, then freezes
 * as a flat fill and stops drawing. Resetting is instant and only happens while the
 * stage is entirely off screen, so there is never a half-splash to see.
 *
 * The flood is made of real dots on a fixed grid (the same grid as the page's dot
 * ground). Behind the front the dots are small; they swell as the front moves on,
 * until neighbours touch and the dots merge into the solid colour. The front is
 * therefore a halftone edge, not a hard one.
 */

export type PaintState = "idle" | "running" | "done";

export interface PaintHandle {
  play(): void;
  reset(): void;
  state(): PaintState;
  destroy(): void;
}

type PaletteName = "blue" | "dark";
type Palette = readonly [string, string, string];

const TAU = Math.PI * 2;
const reduce = typeof window.matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

const PALETTES: Record<PaletteName, Palette> = {
  // 1-bit: the front is white, a black band follows it, and the settled fill is white.
  blue: ["#ffffff", "#000000", "#ffffff"],
  // The mirror image, for the black flood.
  dark: ["#000000", "#ffffff", "#000000"],
};

// Timeline, in seconds. Layer 0 leads, layers 1 and 2 follow it.
const DELAY = [0, 0.14, 0.28] as const;
const DUR = 2.3;
const TOTAL = DELAY[2] + DUR;
const POINTS = 360;
const PITCH = 14; // css px; half of the 28px dot ground, so the two grids line up
const SOFT = 150; // css px behind the front over which a dot swells to full size

interface Wobble { f: number; a: number; p: number }
interface Finger { a: number; w: number; len: number }
interface Drop { a: number; d: number; s: number; l: number; f: number; c: 0 | 1 }
interface Shape { wob: Wobble[]; fingers: Finger[]; drops: Drop[] }

function mulberry(seed: number): () => number {
  let a = seed | 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function smooth(u: number): number {
  const v = clamp01(u);
  return v * v * (3 - 2 * v);
}

// Fast burst, slow creep.
function spread(u: number): number {
  return 1 - Math.pow(1 - clamp01(u), 2.3);
}

function wrapPi(d: number): number {
  let v = (d + Math.PI) % TAU;
  if (v < 0) v += TAU;
  return v - Math.PI;
}

class Splat {
  private readonly c: HTMLCanvasElement;
  private readonly g: CanvasRenderingContext2D;
  private readonly pal: Palette;
  private readonly ox: number;
  private readonly oy: number;
  private mode: PaintState = "idle";
  private raf = 0;
  private t0 = 0;
  private shape: Shape | null = null;
  private w = 1;
  private h = 1;
  private k = 1;
  private readonly onResize: () => void;
  private readonly table: Float32Array[] = [new Float32Array(POINTS), new Float32Array(POINTS), new Float32Array(POINTS)];

  constructor(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("paint: 2d canvas context unavailable");
    this.c = canvas;
    this.g = ctx;
    const name = canvas.getAttribute("data-paint");
    this.pal = name === "dark" || name === "blue" ? PALETTES[name] : PALETTES.blue;
    const ox = parseFloat(canvas.getAttribute("data-ox") ?? "");
    const oy = parseFloat(canvas.getAttribute("data-oy") ?? "");
    this.ox = isNaN(ox) ? 0.5 : ox;
    this.oy = isNaN(oy) ? 0.1 : oy;
    this.measure();
    this.onResize = () => {
      this.measure();
      if (this.mode === "done") this.solid();
    };
    window.addEventListener("resize", this.onResize, { passive: true });
  }

  destroy(): void {
    window.removeEventListener("resize", this.onResize);
    cancelAnimationFrame(this.raf);
    this.mode = "idle";
  }

  state(): PaintState {
    return this.mode;
  }

  private measure(): void {
    const c = this.c;
    this.w = c.clientWidth || 1;
    this.h = c.clientHeight || 1;
    // Dots are round, so they want real pixels.
    this.k = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.max(1, Math.round(this.w * this.k));
    c.height = Math.max(1, Math.round(this.h * this.k));
  }

  // Fresh randomness for every play, fixed for the length of that play.
  private build(): void {
    const rnd = mulberry((Math.random() * 4294967296) >>> 0);
    const wob: Wobble[] = [];
    const freqs = [2, 3, 5];
    const amps = [0.075, 0.05, 0.035];
    for (let i = 0; i < 3; i++) {
      wob.push({ f: freqs[i], a: amps[i] * (0.7 + rnd() * 0.6), p: rnd() * TAU });
    }

    const nF = 9 + Math.floor(rnd() * 4);
    const fingers: Finger[] = [];
    for (let i = 0; i < nF; i++) {
      fingers.push({
        a: ((i + rnd() * 0.8) / nF) * TAU,
        w: 0.07 + rnd() * 0.16,
        len: 0.18 + rnd() * 0.5,
      });
    }

    const drops: Drop[] = [];
    const nD = 22;
    for (let i = 0; i < nD; i++) {
      const big = rnd();
      const d = 0.5 + rnd() * 0.5;
      const l = rnd() * 0.14;
      drops.push({
        a: rnd() * TAU,
        d, // landing distance, as a fraction of the far corner
        s: 3 + Math.pow(big, 2.2) * 24, // radius in css px, scaled to the stage when drawn
        l, // launch time
        f: 0.22 + rnd() * 0.3 + (d - 0.5) * 0.3, // flight time
        c: rnd() < 0.7 ? 0 : 1,
      });
    }
    this.shape = { wob, fingers, drops };
  }

  private radius(th: number, layer: number, u: number): number {
    const s = this.shape;
    if (!s) return 0;
    let v = 1;
    for (const wb of s.wob) v += wb.a * Math.sin(wb.f * th + wb.p + layer * 0.5);
    // Fingers are longest in the first instant and relax as the splat settles.
    const relax = 1 - 0.5 * smooth(u);
    const lay = 1 - 0.22 * layer;
    for (const f of s.fingers) {
      v += f.len * relax * lay * Math.exp(-Math.pow(Math.abs(wrapPi(th - f.a)) / f.w, 1.6));
    }
    return v;
  }

  private solid(): void {
    const g = this.g;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, this.c.width, this.c.height);
    g.fillStyle = this.pal[2];
    g.fillRect(0, 0, this.c.width, this.c.height);
  }

  private clear(): void {
    this.g.setTransform(1, 0, 0, 1, 0, 0);
    this.g.clearRect(0, 0, this.c.width, this.c.height);
  }

  private draw(t: number): void {
    const shape = this.shape;
    if (!shape) return;
    const g = this.g;
    const w = this.w;
    const h = this.h;
    const ox = this.ox * w;
    const oy = this.oy * h;
    const far = Math.max(
      Math.hypot(ox, oy),
      Math.hypot(w - ox, oy),
      Math.hypot(ox, h - oy),
      Math.hypot(w - ox, h - oy),
    );
    const rmax = far / 0.74;
    const scale = Math.min(w, h) / 900;
    const pal = this.pal;

    g.setTransform(this.k, 0, 0, this.k, 0, 0);
    g.clearRect(0, 0, w, h);

    // One radius per angle per layer per frame; every dot then looks its layer up.
    const reach = [0, 0, 0];
    for (let L = 0; L < 3; L++) {
      const u = clamp01((t - DELAY[L]) / DUR);
      if (t - DELAY[L] <= 0) {
        reach[L] = -1;
        continue;
      }
      reach[L] = rmax * spread(u);
      const row = this.table[L];
      for (let j = 0; j < POINTS; j++) row[j] = reach[L] * this.radius((j / POINTS) * TAU, L, u);
    }

    // Droplets fly ahead of the flood, each one a small cluster of dots.
    g.fillStyle = pal[0];
    for (const d of shape.drops) {
      if (t < d.l) continue;
      const fl = clamp01((t - d.l) / d.f);
      const dist = d.d * far * (1 - (1 - fl) * (1 - fl));
      const x = ox + Math.cos(d.a) * dist;
      const y = oy + Math.sin(d.a) * dist;
      if (x < -40 || x > w + 40 || y < -40 || y > h + 40) continue;
      const r = d.s * Math.max(scale, 0.55);
      const landed = clamp01((t - d.l - d.f) / 0.3);
      const rr = Math.max(PITCH * 0.6, r * (1 + 0.28 * Math.sin(landed * Math.PI)) * (1 + 0.8 * (1 - fl)));
      const i0 = Math.floor((x - rr) / PITCH);
      const i1 = Math.ceil((x + rr) / PITCH);
      const j0 = Math.floor((y - rr) / PITCH);
      const j1 = Math.ceil((y + rr) / PITCH);
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const cx = (i + 0.5) * PITCH;
          const cy = (j + 0.5) * PITCH;
          if (Math.hypot(cx - x, cy - y) > rr) continue;
          g.beginPath();
          g.arc(cx, cy, PITCH * 0.36, 0, TAU);
          g.fill();
        }
      }
    }

    // The flood. Each cell belongs to the innermost layer that has reached it.
    const cols = Math.ceil(w / PITCH);
    const rows = Math.ceil(h / PITCH);
    const sq: number[] = [];
    const dots: number[] = [];
    for (let j = 0; j < rows; j++) {
      const cy = (j + 0.5) * PITCH;
      for (let i = 0; i < cols; i++) {
        const cx = (i + 0.5) * PITCH;
        const dx = cx - ox;
        const dy = cy - oy;
        const dist = Math.hypot(dx, dy);
        let a = Math.atan2(dy, dx);
        if (a < 0) a += TAU;
        const bin = Math.min(POINTS - 1, Math.floor((a / TAU) * POINTS));
        let top = -1;
        let age = 0;
        for (let L = 2; L >= 0; L--) {
          if (reach[L] < 0) continue;
          const edge = this.table[L][bin];
          if (dist <= edge) {
            top = L;
            age = clamp01((edge - dist) / SOFT);
            break;
          }
        }
        if (top < 0) continue;
        if (top > 0) sq.push(cx, cy, top - 1);
        dots.push(cx, cy, top, age);
      }
    }
    const half = PITCH / 2;
    for (let n = 0; n < sq.length; n += 3) {
      g.fillStyle = pal[sq[n + 2]];
      g.fillRect(sq[n] - half - 0.5, sq[n + 1] - half - 0.5, PITCH + 1, PITCH + 1);
    }
    for (let n = 0; n < dots.length; n += 4) {
      const age = dots[n + 3];
      const e = age * age * (3 - 2 * age);
      g.fillStyle = pal[dots[n + 2]];
      g.beginPath();
      g.arc(dots[n], dots[n + 1], PITCH * (0.1 + 0.66 * e), 0, TAU);
      g.fill();
    }
  }

  play(): void {
    if (this.mode !== "idle") return;
    this.measure();
    if (reduce) {
      this.mode = "done";
      this.solid();
      return;
    }
    this.build();
    this.mode = "running";
    this.t0 = performance.now();
    const frame = (now: number): void => {
      if (this.mode !== "running") return;
      const t = Math.max((now - this.t0) / 1000, 0);
      if (t >= TOTAL) {
        this.mode = "done";
        this.solid();
        return;
      }
      this.draw(t);
      this.raf = requestAnimationFrame(frame);
    };
    frame(this.t0);
  }

  // Instant. Only call this while the stage is off screen.
  reset(): void {
    if (this.mode === "idle") return;
    cancelAnimationFrame(this.raf);
    this.mode = "idle";
    this.clear();
  }
}

/** Mounts a splat on a canvas. The canvas must carry data-paint and optionally data-ox / data-oy. */
export function mountPaint(canvas: HTMLCanvasElement): PaintHandle {
  const s = new Splat(canvas);
  return {
    play: () => s.play(),
    reset: () => s.reset(),
    state: () => s.state(),
    destroy: () => s.destroy(),
  };
}
