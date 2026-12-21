import { useLayoutEffect, useRef, useState } from "react";
import { landscape, treeline } from "./scenery.js";
import { Arrow, Mountain, Wordmark } from "./Art";
import { Sound } from "./Sound";
import type { Tool } from "../lib/tools";

export function Sprite({ tool }: { tool: Tool }) {
  const lines = tool.pixels.trim().split("\n");
  return (
    <svg
      className="sprite"
      viewBox="0 0 22 22"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {lines.map((line, y) =>
        [...line].map((ch, x) =>
          ch === "." ? null : (
            <rect
              key={x}
              x={x + 1}
              y={y + Math.floor((22 - lines.length) / 2)}
              width="1"
              height="1"
              fill={ch === "a" ? "#523545" : tool.palette[Number(ch) - 1]}
            />
          ),
        ),
      )}
    </svg>
  );
}

export function Panorama({ home }: { home: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const hero = ref.current!;
    let last = 0;
    const draw = () => {
      const ratio = hero.clientWidth / hero.clientHeight;
      if (!Number.isFinite(ratio) || ratio === last) return;
      last = ratio;
      landscape(hero, hero.querySelector("#dusk"), false);
      landscape(hero, hero.querySelector("#midnight"), true);
    };
    const observer = new ResizeObserver(draw);
    draw();
    observer.observe(hero);
    return () => observer.disconnect();
  }, [home]);
  return (
    <header
      ref={ref}
      className={"panorama " + (home ? "" : "banner")}
      id="home"
    >
      {["dusk", "midnight"].map((id) => (
        <div id={id} key={id} className="scene" aria-hidden="true">
          <canvas className="sky" />
          <canvas className="middle" />
          <canvas className="near" />
        </div>
      ))}
      <div id="fireflies" aria-hidden="true">
        {Array.from({ length: 26 }, (_, i) => {
          const x = (i * 37.89) % 99;
          return (
            <i
              key={i}
              style={{
                left: x + "%",
                top: 77 + ((i * 13.7) % (x < 20 || x > 80 ? 13 : 22)) + "%",
                animationDelay: -i * 0.97 + "s",
              }}
            />
          );
        })}
      </div>
      <nav className="topbar" aria-label="Main">
        <a className="brand" href="/">
          <Mountain />
          Axiom
        </a>
        <div className="pair">
          <a href="/#tools">Tools</a>
          <a href="/#studio">Studio</a>
          <a className="gh" href="https://github.com/axiomwtf">
            GitHub
            <Arrow />
          </a>
        </div>
      </nav>
      {home && (
        <div className="title">
          <h1 tabIndex={-1} aria-label="Axiom">
            <Wordmark />
          </h1>
          <p>An independent software studio.</p>
        </div>
      )}
    </header>
  );
}

export function Woods() {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const observer = new ResizeObserver(() => treeline(el));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <canvas id="woods" ref={ref} aria-hidden="true" />;
}

export function Controls({ home }: { home: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [night, setNight] = useState(false);
  useLayoutEffect(() => {
    document.body.classList.toggle("night", night);
  }, [night]);
  useLayoutEffect(() => {
    const controls = ref.current!,
      hero = document.getElementById("home")!;
    const jump = controls.querySelector<HTMLElement>(".jump");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function move() {
      const progress = Math.max(0, scrollY) / hero.clientHeight;
      if (jump) {
        const opacity = Math.max(0, 1 - progress * 5);
        jump.style.opacity = String(opacity);
        jump.style.visibility = opacity ? "visible" : "hidden";
      }
      controls.classList.toggle("compact", !home || progress >= 0.2);
      const y = reduced.matches ? 0 : Math.min(hero.clientHeight, scrollY);
      hero.style.setProperty("--sky-y", y * 0.32 + "px");
      hero.style.setProperty("--middle-y", y * 0.14 + "px");
      hero.style.setProperty("--title-y", y * 0.1 + "px");
    }
    move();
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", move);
    reduced.addEventListener("change", move);
    return () => {
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", move);
      reduced.removeEventListener("change", move);
    };
  }, [home]);
  const mode = night ? "Sunset mode" : "Night mode";
  return (
    <div className="controls" ref={ref}>
      <button
        id="mode"
        title={mode}
        aria-label="Night mode"
        aria-pressed={night}
        onClick={() => setNight((n) => !n)}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path
            d={
              night
                ? "M7 0h2v3H7ZM7 13h2v3H7ZM0 7h3v2H0ZM13 7h3v2h-3ZM5 5h6v6H5ZM2 2h2v2H2ZM12 2h2v2h-2ZM12 12h2v2h-2ZM2 12h2v2H2Z"
                : "M6 0h3v2H7v6h2v2h5V8h2v4h-2v2h-2v2H4v-2H2v-2H0V5h2V3h2V1h2Z"
            }
          />
        </svg>
        <span>{mode}</span>
      </button>
      {home && (
        <a href="#tools" className="jump">
          Explore tools
          <svg viewBox="0 0 16 12" aria-hidden="true">
            <path d="M0 0h4v3h3v3h2V3h3V0h4v4h-3v3h-3v3H6V7H3V4H0Z" />
          </svg>
        </a>
      )}
      <Sound />
    </div>
  );
}
