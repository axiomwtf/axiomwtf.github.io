/*
 * Real dot-matrix type. Each character is JetBrains Mono ExtraBold (the bundled
 * /fonts/JetBrainsMono-ExtraBold.ttf) drawn to a canvas and sampled onto a dot
 * grid: a dot is lit where the glyph covers the cell. No masks, no clipping, no
 * background-clip: the result is a list of dots, drawn as round SVG dots.
 *
 * The grid is 7 columns wide (one monospace advance, 0.6em) and 13 rows tall
 * (ascender to descender), so the cap height lands on 8 or 9 dots.
 */

export const COLS = 7;
export const ROWS = 13;
const ADV = 0.6; // JetBrains Mono advance, in em
const PITCH = ADV / COLS; // one dot cell, in em
const TOP = 0.8; // em from the top of the grid to the baseline
const SAMPLE_PX = 140; // font size the glyphs are sampled at
const FAMILY = '"JetBrains Mono"';

let loaded = false;
let loading: Promise<void> | null = null;
const cache = new Map<string, string>();
const listeners = new Set<() => void>();

export function fontLoaded(): boolean {
  return loaded;
}

/** Resolves once the bundled font is ready to be sampled. */
export function loadDotFont(): Promise<void> {
  if (loaded) return Promise.resolve();
  if (!loading) {
    const fonts = document.fonts;
    loading = (fonts ? fonts.load(`800 ${SAMPLE_PX}px ${FAMILY}`, "axiom0") : Promise.resolve([]))
      .catch(() => [])
      .then(() => {
        loaded = true;
        listeners.forEach((fn) => fn());
      });
  }
  return loading;
}

export function onDotFont(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

let ctx: CanvasRenderingContext2D | null = null;
const W = Math.ceil(ADV * SAMPLE_PX);
const H = Math.ceil(ROWS * PITCH * SAMPLE_PX);
const CELL = PITCH * SAMPLE_PX;

function sampler(): CanvasRenderingContext2D {
  if (!ctx) {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    ctx = c.getContext("2d", { willReadFrequently: true })!;
  }
  return ctx;
}

/**
 * The dots of one character as an SVG path of zero-length round-capped segments
 * ("M x y h0 ..."), in grid units. Stroked with a round cap, each is a dot.
 */
export function glyphDots(ch: string): string {
  if (!loaded || ch === " ") return "";
  const hit = cache.get(ch);
  if (hit !== undefined) return hit;
  const g = sampler();
  g.clearRect(0, 0, W, H);
  g.fillStyle = "#000";
  g.font = `800 ${SAMPLE_PX}px ${FAMILY}`;
  g.textBaseline = "alphabetic";
  g.fillText(ch, 0, TOP * SAMPLE_PX);
  const data = g.getImageData(0, 0, W, H).data;
  let d = "";
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x0 = Math.floor(c * CELL);
      const x1 = Math.min(W, Math.floor((c + 1) * CELL));
      const y0 = Math.floor(r * CELL);
      const y1 = Math.min(H, Math.floor((r + 1) * CELL));
      let sum = 0;
      let n = 0;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          sum += data[(y * W + x) * 4 + 3];
          n++;
        }
      }
      if (n && sum / n / 255 >= 0.45) d += `M${c + 0.5} ${r + 0.5}h0`;
    }
  }
  cache.set(ch, d);
  return d;
}
