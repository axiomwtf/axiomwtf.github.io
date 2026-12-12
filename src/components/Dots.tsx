import { Fragment, useEffect, useMemo, useState, type CSSProperties } from "react";
import { css } from "../lib/css";
import { COLS, ROWS, fontLoaded, glyphDots, loadDotFont, onDotFont } from "../lib/dotfont";
import { LOGO_DOTS, LOGO_DOT_R, LOGO_ORIGIN, LOGO_PITCH, LOGO_VIEWBOX } from "../lib/logoDots";

/** Re-renders once the font has been sampled. */
function useDotFont(): boolean {
  const [ready, setReady] = useState(fontLoaded());
  useEffect(() => {
    if (fontLoaded()) {
      setReady(true);
      return;
    }
    const off = onDotFont(() => setReady(true));
    void loadDotFont();
    return off;
  }, []);
  return ready;
}

/** Each hero letter arrives on its own path, so no two move in lockstep. */
const LETTERS = [
  { ld: ".00s", du: "1.55s", ez: "cubic-bezier(.16,.8,.2,1)", sa: "620deg" },
  { ld: ".07s", du: "1.2s", ez: "cubic-bezier(.34,1.45,.55,1)", sa: "560deg" },
  { ld: ".22s", du: "1.8s", ez: "cubic-bezier(.3,1.5,.5,1)", sa: "-520deg" },
  { ld: ".16s", du: "1.3s", ez: "cubic-bezier(.2,.85,.25,1)", sa: "760deg" },
  { ld: ".31s", du: "1.65s", ez: "cubic-bezier(.12,.9,.2,1)", sa: "-420deg" },
  { ld: ".12s", du: "1.4s", ez: "cubic-bezier(.3,1.5,.5,1)", sa: "-480deg" },
  { ld: ".26s", du: "1.6s", ez: "cubic-bezier(.34,1.45,.55,1)", sa: "600deg" },
  { ld: ".22s", du: "1.55s", ez: "cubic-bezier(.16,.8,.2,1)", sa: "520deg" },
];

interface DotTextProps {
  text: string;
  /** Hero mode: every letter is its own element, so it can fly in by itself. */
  split?: boolean;
}

/**
 * Display type as a real dot matrix. The text stays in the DOM for readers and
 * search; the dots are decoration.
 */
export function DotText({ text, split = false }: DotTextProps) {
  const ready = useDotFont();
  const words = text.split(" ");
  let n = 0;
  return (
    <span className="dt">
      <span className="sr">{text}</span>
      <span className="dt__v" aria-hidden="true">
        {words.map((word, wi) => (
          <Fragment key={wi}>
            {wi > 0 ? " " : null}
            <span className="dt__w">
              {Array.from(word).map((ch, ci) => {
                const L = split ? LETTERS[n++ % LETTERS.length] : null;
                return (
                  <svg
                    key={ci}
                    className={split ? "dt__c lt" : "dt__c"}
                    viewBox={`0 0 ${COLS} ${ROWS}`}
                    style={L ? css({ "--ld": L.ld, "--du": L.du, "--ez": L.ez, "--sa": L.sa }) : undefined}
                  >
                    <path d={ready ? glyphDots(ch) : ""} />
                  </svg>
                );
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}

interface DotShapeProps {
  /** The shape, as an SVG path string (circles as arcs). */
  d: string;
  viewBox: readonly [number, number, number, number];
  /** Grid spacing in viewBox units. */
  pitch: number;
  /** Dot radius as a share of the pitch. */
  fill?: number;
  className?: string;
}

/** A filled shape, rebuilt from dots: a dot wherever a grid point lies inside the path. */
export function DotShape({ d, viewBox, pitch, fill = 0.42, className }: DotShapeProps) {
  const [x, y, w, h] = viewBox;
  const dots = useMemo(() => {
    const g = document.createElement("canvas").getContext("2d")!;
    const path = new Path2D(d);
    let out = "";
    for (let j = 0; j * pitch < h; j++) {
      for (let i = 0; i * pitch < w; i++) {
        const px = x + (i + 0.5) * pitch;
        const py = y + (j + 0.5) * pitch;
        if (g.isPointInPath(path, px, py)) out += `M${px.toFixed(3)} ${py.toFixed(3)}h0`;
      }
    }
    return out;
  }, [d, x, y, w, h, pitch]);
  return (
    <svg className={className} viewBox={`${x} ${y} ${w} ${h}`} aria-hidden="true">
      <path d={dots} fill="none" stroke="currentColor" strokeWidth={pitch * fill * 2} strokeLinecap="round" />
    </svg>
  );
}

const ARC_D =
  "M557 388 C610 365 680 337 757 309 C830 283 910 273 983 273 C1000 273 1020 275 1036 279 L1036 266 C1022 267 1000 265 981 265 C930 265 880 271 828 281 C760 297 700 318 650 340 C620 353 590 372 557 388 Z " +
  "M1014.1 280.4 a24.2 24.2 0 1 0 48.4 0 a24.2 24.2 0 1 0 -48.4 0 Z";
const STAR_D = "M0 -1 L.16 -.16 L1 0 L.16 .16 L0 1 L-.16 .16 L-1 0 L-.16 -.16 Z";

export function DotArc() {
  return <DotShape className="arc" d={ARC_D} viewBox={[548, 252, 520, 150]} pitch={3} fill={0.4} />;
}

export function DotStar() {
  return <DotShape className="star" d={STAR_D} viewBox={[-1, -1, 2, 2]} pitch={0.022} fill={0.38} />;
}

/** Deterministic noise, so the logo's dots scatter the same way every render. */
function rnd(i: number, k: number): number {
  const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** The axiom wordmark: every dot is a circle, and each flies in on its own. */
export function DotLogo() {
  const dots = useMemo(() => {
    const out: Array<{ cx: number; cy: number; style: CSSProperties }> = [];
    const maxCol = 70;
    for (let i = 0; i < LOGO_DOTS.length; i += 2) {
      const col = LOGO_DOTS[i];
      const row = LOGO_DOTS[i + 1];
      const k = i / 2;
      out.push({
        cx: LOGO_ORIGIN + col * LOGO_PITCH,
        cy: 31.5 + row * LOGO_PITCH,
        style: css({
          "--d": `${((col / maxCol) * 0.8 + rnd(k, 1) * 0.35).toFixed(3)}s`,
          "--tx": `${((rnd(k, 2) - 0.5) * 360).toFixed(0)}px`,
          "--ty": `${((rnd(k, 3) - 0.5) * 360).toFixed(0)}px`,
        }),
      });
    }
    return out;
  }, []);
  return (
    <svg className="hero__logo" viewBox={LOGO_VIEWBOX} aria-hidden="true">
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={LOGO_DOT_R} style={d.style} />
      ))}
    </svg>
  );
}
