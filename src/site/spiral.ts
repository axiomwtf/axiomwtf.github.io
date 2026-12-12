/*
 * A spiral made of dots, as an SVG string: `arms` arms of `per` dots each, winding
 * `turns` times, with the dots growing toward the rim. Used for the load vortex and
 * the climb back to the top. Real circles, so the edges are round, not clipped.
 */
export function spiralSvg(cls: string, arms: number, per: number, turns: number, grow: number): string {
  // On phones the dots sit closer together: more dots per arm, slightly smaller.
  const phone = typeof matchMedia === "function" && matchMedia("(max-width: 860px)").matches;
  if (phone) {
    per = Math.round(per * 1.7);
    grow *= 0.85;
  }
  let c = "";
  for (let a = 0; a < arms; a++) {
    for (let i = 1; i <= per; i++) {
      const t = i / per;
      const ang = (a / arms) * Math.PI * 2 + t * turns * Math.PI * 2;
      const r = 6 + 92 * Math.pow(t, 1.15);
      const s = 0.5 + grow * t;
      c += `<circle cx="${(Math.cos(ang) * r).toFixed(1)}" cy="${(Math.sin(ang) * r).toFixed(1)}" r="${s.toFixed(2)}"/>`;
    }
  }
  return `<svg class="${cls}" viewBox="-100 -100 200 200" aria-hidden="true" fill="currentColor">${c}</svg>`;
}
