import { useRef, useState } from "react";
import { css } from "../lib/css";
import { DotArc, DotLogo, DotStar, DotText } from "../components/Dots";
import { TOOLS } from "../lib/tools";
import { planIntro } from "../site/intro";
import { useSitePage } from "../site/useSitePage";

const TITLE = "honeybun: the whole JS toolchain in one binary";
const DESCRIPTION = "honeybun is a single static binary that replaces npm, npx, esbuild, vite and vitest. Up to 8.4x faster than Bun.";

/**
 * Markup follows the same shape as the knit page: a pinned hero, an overview,
 * the signature fold (a pile of toolchain files collapsing into one binary),
 * a rail of principles, the vocabulary, the command table, and the close.
 */
export function HoneybunPage() {
  const rootRef = useRef<HTMLElement>(null);
  const [plan] = useState(() => planIntro("sub"));
  useSitePage({ kind: "doc", plan, title: TITLE, description: DESCRIPTION, rootRef });

  return (
    <main ref={rootRef}>
    <section className="hero" data-sc-act="pin" data-sc-span="1.7" aria-label="honeybun">
      <div className="sc-stage">
        <a className="hero__home" href="/" aria-label="Go to the axiom home page"><span>home</span></a>
        <div className="plane plane--grid" aria-hidden="true"></div>
        <div className="plane" data-sc-parallax="0.8" aria-hidden="true">
          <DotStar />
        </div>
        <div className="hero__title" data-sc-parallax="-0.4">
          <h1 style={css({ "--n": "9" })}><DotText text="honeybun." split /></h1>
          <div className="hero__row" aria-hidden="true">
            {TOOLS.map((tool) => <span className="tag" key={tool.href}>{tool.name}</span>)}
            {' '}
            <span className="rule"></span>
            {' '}
            <span className="tag tag--ghost">one binary</span>
            <span className="tag tag--ghost">warm</span>
          </div>
        </div>
        <div className="plane" data-sc-parallax="-1.6" aria-hidden="true">
          <DotArc />
        </div>
        <div className="sc-copy sc-copy--lead hero__copy" data-sc-cue="0 0.7 0 0.45">
          <p className="sc-lede">npm, npx, esbuild, vite and vitest in one binary.</p>
        </div>
      </div>
    </section>
    <section className="sec" id="overview" data-sc-act="flow" aria-labelledby="overview-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="overview-h"><DotText text="One binary." /></h2>
        </div>
        <div className="prose">
          <p>honeybun is a single static binary, <code>honey</code>, that carries the whole JavaScript dev workflow: a package manager, a runtime, a bundler, a minifier and a test runner. TypeScript is native — transpiled with the Oxc parser. No type-checking; use tsc for that.</p>
          <p>Packages land in a flat <code>.cinm/</code> store with <code>honey.lock</code>. The same version is hard-linked across projects, and <code>node_modules</code> stays a symlink, so existing tooling keeps working.</p>
          <p>A persistent daemon holds a warm V8 isolate, so every <code>honey run</code> is an IPC round trip instead of an engine start. Warm, it is up to 8.4x faster than Bun — and warm runs are the runs you actually have.</p>
        </div>
        <div style={css({ "marginTop": "40px", "display": "flex", "gap": "16px", "flexWrap": "wrap" })}>
          <a className="cta" href="/honeyspec.md" target="_blank" rel="noopener"><DotText text="Read the spec!" /></a>
          <a className="cta" href="https://github.com/axiomwtf/honeybun" target="_blank" rel="noopener"><DotText text="github.com/axiomwtf/honeybun" /></a>
        </div>
      </div>
    </section>
    {/* Chip merge: the same act as the homepage. The toolchain folds into one binary. */}
    <section className="peak peak--scatter" id="peak" data-sc-act="pin" data-sc-span="3.2" aria-label="npm, node, esbuild, vite, vitest and their config files fold into one honey binary.">
      <div className="sc-stage">
        <canvas className="paint" data-paint="blue" data-ox="0.5" data-oy="0.1" aria-hidden="true"></canvas>
        <div className="pile" aria-hidden="true">
          <div className="pulse"></div>
          <div className="scan"></div>
          <span className="chip" style={css({ "--dx": "-14", "--dy": "14", "--r": "13", "--o": "1.0", "--z": "1.1" })}>package.json</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "15", "--r": "-13", "--o": "0.29", "--z": "-1.3" })}>package-lock.json</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-20", "--dy": "4", "--r": "-9", "--o": "0.39", "--z": "1.5" })}>node_modules/</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-11", "--dy": "-26", "--r": "-8", "--o": "0.93", "--z": "-1.3" })}>tsconfig.json</span>
          {' '}
          <span className="chip" style={css({ "--dx": "30", "--dy": "4", "--r": "6", "--o": "0.57", "--z": "-0.9" })}>vite.config.ts</span>
          {' '}
          <span className="chip" style={css({ "--dx": "19", "--dy": "2", "--r": "6", "--o": "0.31", "--z": "-1.5" })}>vitest.config.ts</span>
          {' '}
          <span className="chip" style={css({ "--dx": "45", "--dy": "11", "--r": "-8", "--o": "0.71", "--z": "-1.5" })}>bunfig.toml</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-29", "--dy": "5", "--r": "-15", "--o": "0.56", "--z": "-0.1" })}>.nvmrc</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-33", "--dy": "-24", "--r": "15", "--o": "0.38", "--z": "-0.3" })}>yarn.lock</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "-2", "--r": "14", "--o": "0.3", "--z": "1.2" })}>main.tsx</span>
          {' '}
          <span className="chip" style={css({ "--dx": "12", "--dy": "34", "--r": "14", "--o": "0.64", "--z": "-1.2" })}>util.spec.ts</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-34", "--dy": "35", "--r": "9", "--o": "0.01", "--z": "0.4" })}>bundle.js</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-2", "--dy": "4", "--r": "-6", "--o": "0.09", "--z": "0.3" })}>main.js.map</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-3", "--dy": "-37", "--r": "10", "--o": "0.62", "--z": "-1.1" })}>esbuild</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "-31", "--r": "-11", "--o": "0.18", "--z": "-1.0" })}>node</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-3", "--dy": "-23", "--r": "-7", "--o": "0.74", "--z": "1.4" })}>npx</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-33", "--dy": "-32", "--r": "14", "--o": "0.08", "--z": "-1.4" })}>vite</span>
          {' '}
          <span className="chip" style={css({ "--dx": "40", "--dy": "-26", "--r": "8", "--o": "0.74", "--z": "-0.3" })}>vitest</span>
          {' '}
          <span className="chip" style={css({ "--dx": "0", "--dy": "37", "--r": "13", "--o": "0.18", "--z": "0.7" })}>npm</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "-24", "--r": "-12", "--o": "0.56", "--z": "1.1" })}>ts-node</span>
          {' '}
          <span className="chip" style={css({ "--dx": "33", "--dy": "23", "--r": "8", "--o": "0.92", "--z": "-0.9" })}>index.d.ts</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-21", "--dy": "-13", "--r": "11", "--o": "0.45", "--z": "-1.3" })}>styles.css</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "-34", "--r": "13", "--o": "0.57", "--z": "-1.1" })}>tsup.config.ts</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-1", "--dy": "24", "--r": "10", "--o": "0.66", "--z": "0.6" })}>jest.config.js</span>
          {' '}
          <span className="chip chip--git" style={css({ "--dx": "10", "--dy": "-12", "--r": "-4", "--o": ".9", "--z": "1.2" })}>devDependencies</span>
          <div className="onefile">
            <b>honey</b>
            <span>One binary. Everything warm.</span>
          </div>
        </div>
        <h2 className="sc-copy sc-display sc-display--md peak__a" data-sc-cue="0.02 0.36 0.15 0.3"><DotText text="Five tools' worth of config." /></h2>
        <h2 className="sc-copy sc-display sc-display--lg peak__b" data-sc-cue="0.58 1 0.3 0"><DotText text="One static binary, no runtime to install." /></h2>
      </div>
    </section>
    <section className="approach approach--doc" id="approach" data-autorun="" data-sc-act="pan" data-sc-span="2.2" aria-labelledby="warm-h">
      <div className="sc-stage">
        <canvas className="paint" data-paint="dark" data-ox="0.5" data-oy="0.06" aria-hidden="true"></canvas>
        <div className="sc-wrap approach__head">
          <h2 id="warm-h" className="sc-display sc-display--xl"><DotText text="Always warm." /></h2>
        </div>
        <div className="rail" data-sc-pan="0.05">
          <article className="principle">
            <h3><DotText text="A resident daemon" /></h3>
            <p>The daemon keeps the engine alive. Every run is an IPC round trip, not a start-up.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Snapshot init" /></h3>
            <p>A build-time V8 context snapshot makes even a fresh engine cheap, and the snapshot ships inside the binary.</p>
          </article>
          <article className="principle">
            <h3><DotText text="mtime-validated" /></h3>
            <p>The module cache re-validates each cached file with one stat, edits picked up instantly.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Watch in the daemon" /></h3>
            <p>Both <code>run --watch</code> and <code>build --watch</code> live in the daemon, event-driven (inotify on Linux, kqueue on macOS), no polling.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="sec" data-sc-act="flow">
      <div className="sc-wrap">
        <pre>{"honey install                                    # install dependencies (npm registry)\nhoney run main.tsx                                # run TS directly, warm daemon\nhoney add react react-dom dayjs                   # install into .cinm/ + honey.lock\nhoney build src/main.tsx -o dist/                 # bundle with tree-shaking\nhoney build src/main.tsx -p                       # production: minify + defines\nhoney test                                        # vitest-style suites, warm runner"}</pre>
        <p className="note">Real <code>node_modules</code> resolves too, so existing projects just run.</p>
      </div>
    </section>
    <section className="sec" id="why" data-sc-act="flow" aria-labelledby="why-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="why-h"><DotText text="What it replaces." /></h2>
        </div>
        <div className="prose" style={css({ "marginBottom": "32px" })}>
          <p>Every part is written from scratch in Rust on upstream V8 — no Bun code, no Zig, nothing forked. Bundles inline relative and bare imports, prune unused exports, extract CSS, and emit sourcemaps; the test runner reads vitest-style files and reports per-file timings.</p>
        </div>
        <dl className="rows">
          <div>
            <dt>npm / npx</dt>
            <dd><code>honey install</code>, <code>honey add</code> and <code>honey remove</code> manage packages straight from the registry into the store; <code>honey migrate</code> imports existing package.json and lockfiles</dd>
          </div>
          <div>
            <dt>node</dt>
            <dd><code>honey run</code> executes JS and TS on V8, with <code>node:</code> builtins and CommonJS or ESM</dd>
          </div>
          <div>
            <dt>esbuild / vite</dt>
            <dd><code>honey build</code> bundles, minifies and sourcemaps; watch mode rebuilds in the daemon, warm</dd>
          </div>
          <div>
            <dt>vitest</dt>
            <dd><code>honey test</code> runs the whole suite in the warm engine, one report per run</dd>
          </div>
          <div>
            <dt>tsc</dt>
            <dd>not replaced — Oxc transpiles types away; full type-checking stays with tsc</dd>
          </div>
          <div>
            <dt>hxney</dt>
            <dd>one-off package executor (npx/bunx equivalent); <code>hxney npm</code> proxies a bundled npm, bare <code>hxney</code> opens a JS shell</dd>
          </div>
        </dl>
      </div>
    </section>
    <section className="close close--doc" id="contact" aria-labelledby="contact-h">
      <div className="sc-wrap">
        <h2 id="contact-h" data-sc-in=""><DotText text="Find us on GitHub." /></h2>
        <a className="cta" href="https://github.com/axiomwtf/honeybun"><DotText text="github.com/axiomwtf/honeybun" /></a>
      </div>
      <footer className="foot">
        <div className="sc-wrap">
          <span>© axiom</span>
          <span>honeybun 0.1.0 · Rust</span>
        </div>
      </footer>
    </section>
    </main>
  );
}
