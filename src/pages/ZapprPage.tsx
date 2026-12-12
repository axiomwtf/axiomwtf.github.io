import { useRef, useState } from "react";
import { css } from "../lib/css";
import { DotArc, DotStar, DotText } from "../components/Dots";
import { TOOLS } from "../lib/tools";
import { planIntro } from "../site/intro";
import { useSitePage } from "../site/useSitePage";

const TITLE = "zappr: one binary, native UI";
const DESCRIPTION = "zappr is a compiled language with native UI, structured parallelism and ARC memory safety built in. The whole toolchain is one binary: zap.";

/**
 * Markup follows the doc-page shape shared with knit, vfsx and poly. The
 * behaviour lives in src/site/initSite.ts and is started by useSitePage.
 */
export function ZapprPage() {
  const rootRef = useRef<HTMLElement>(null);
  const [plan] = useState(() => planIntro("sub"));
  useSitePage({ kind: "doc", plan, title: TITLE, description: DESCRIPTION, rootRef });

  return (
    <main ref={rootRef}>
    <section className="hero" data-sc-act="pin" data-sc-span="1.7" aria-label="zappr">
      <div className="sc-stage">
        <a className="hero__home" href="/" aria-label="Go to the axiom home page"><span>home</span></a>
        <div className="plane plane--grid" aria-hidden="true"></div>
        <div className="plane" data-sc-parallax="0.8" aria-hidden="true">
          <DotStar />
        </div>
        <div className="hero__title" data-sc-parallax="-0.4">
          <h1 style={css({ "--n": "5" })}><DotText text="zappr." split /></h1>
          <div className="hero__row" aria-hidden="true">
            {TOOLS.map((tool) => <span className="tag" key={tool.href}>{tool.name}</span>)}
            {' '}
            <span className="rule"></span>
            {' '}
            <span className="tag tag--ghost">one binary</span>
            <span className="tag tag--ghost">native UI</span>
          </div>
        </div>
        <div className="plane" data-sc-parallax="-1.6" aria-hidden="true">
          <DotArc />
        </div>
        <div className="sc-copy sc-copy--lead hero__copy" data-sc-cue="0 0.7 0 0.45">
          <p className="sc-lede">A compiled language with the UI built in.</p>
        </div>
      </div>
    </section>
    <section className="sec" id="overview" data-sc-act="flow" aria-labelledby="overview-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="overview-h"><DotText text="One binary." /></h2>
        </div>
        <div className="prose">
          <p>zappr is a compiled, fully native language. The tool is <code>zap</code>: compiler, build driver, runner, package manager and formatter at once. It compiles to Linux and Windows — the backend lowers to LLVM IR in-process and emits native machine code; the artifact is machine code, not an interpreter hosting packed source.</p>
          <p>Native UI is part of the language, not a bolt-on. Elements are values; you build them, wire events and change properties, and the screen follows.</p>
          <p>Memory safety comes from move semantics and ARC, and borrow safety from one local exclusivity law. No garbage collector, no lifetime annotations, no async/await, no function colors.</p>
        </div>
        <div style={css({ "marginTop": "40px" })}>
          <a className="cta" href="/zapspec.md" target="_blank" rel="noopener"><DotText text="Read the spec!" /></a>
        </div>
      </div>
    </section>
    {/* Chip merge: same act as the homepage. */}
    <section className="peak peak--scatter" id="peak" data-sc-act="pin" data-sc-span="3.2" aria-label="Scattered toolchain files fold into one zap binary.">
      <div className="sc-stage">
        <canvas className="paint" data-paint="blue" data-ox="0.5" data-oy="0.1" aria-hidden="true"></canvas>
        <div className="pile" aria-hidden="true">
          <div className="pulse"></div>
          <div className="scan"></div>
          <span className="chip" style={css({ "--dx": "-14", "--dy": "14", "--r": "13", "--o": "1.0", "--z": "1.1" })}>Cargo.toml</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "15", "--r": "-13", "--o": "0.29", "--z": "-1.3" })}>cc</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-20", "--dy": "4", "--r": "-9", "--o": "0.39", "--z": "1.5" })}>ld</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-11", "--dy": "-26", "--r": "-8", "--o": "0.93", "--z": "-1.3" })}>Makefile</span>
          {' '}
          <span className="chip" style={css({ "--dx": "30", "--dy": "4", "--r": "6", "--o": "0.57", "--z": "-0.9" })}>clang</span>
          {' '}
          <span className="chip" style={css({ "--dx": "19", "--dy": "2", "--r": "6", "--o": "0.31", "--z": "-1.5" })}>llvm</span>
          {' '}
          <span className="chip" style={css({ "--dx": "45", "--dy": "11", "--r": "-8", "--o": "0.71", "--z": "-1.5" })}>tsconfig.json</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-29", "--dy": "5", "--r": "-15", "--o": "0.56", "--z": "-0.1" })}>webpack</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-33", "--dy": "-24", "--r": "15", "--o": "0.38", "--z": "-0.3" })}>node_modules</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "-2", "--r": "14", "--o": "0.3", "--z": "1.2" })}>CMakeLists.txt</span>
          {' '}
          <span className="chip" style={css({ "--dx": "12", "--dy": "34", "--r": "14", "--o": "0.64", "--z": "-1.2" })}>package.json</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-34", "--dy": "35", "--r": "9", "--o": "0.01", "--z": "0.4" })}>vite</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-2", "--dy": "4", "--r": "-6", "--o": "0.09", "--z": "0.3" })}>esbuild</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-3", "--dy": "-37", "--r": "10", "--o": "0.62", "--z": "-1.1" })}>pkg-config</span>
          {' '}
          <span className="chip" style={css({ "--dx": "47", "--dy": "-31", "--r": "-11", "--o": "0.18", "--z": "-1.0" })}>clang-format</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-3", "--dy": "-23", "--r": "-7", "--o": "0.74", "--z": "1.4" })}>bindgen</span>
          {' '}
          <span className="chip chip--git" style={css({ "--dx": "10", "--dy": "-12", "--r": "-4", "--o": ".9", "--z": "1.2" })}>chained tools</span>
          <div className="onefile">
            <b>zap</b>
            <span>Compiler, driver, runner, packager, formatter.</span>
          </div>
        </div>
        <h2 className="sc-copy sc-display sc-display--md peak__a" data-sc-cue="0.02 0.36 0.15 0.3"><DotText text="No sidecars." /></h2>
        <h2 className="sc-copy sc-display sc-display--lg peak__b" data-sc-cue="0.58 1 0.3 0"><DotText text="The whole toolchain is one binary." /></h2>
      </div>
    </section>
    <section className="approach approach--doc" id="approach" data-autorun="" data-sc-act="pan" data-sc-span="2.2" aria-labelledby="safe-h">
      <div className="sc-stage">
        <canvas className="paint" data-paint="dark" data-ox="0.5" data-oy="0.06" aria-hidden="true"></canvas>
        <div className="sc-wrap approach__head">
          <h2 id="safe-h" className="sc-display sc-display--xl"><DotText text="Safe by law." /></h2>
        </div>
        <div className="rail" data-sc-pan="0.05">
          <article className="principle">
            <h3><DotText text="Move + ARC" /></h3>
            <p>A referent cannot die while an alias exists, so dangling is impossible by construction. Cycles are <code>weak</code>'s job.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Exclusivity" /></h3>
            <p>At most one writer or any number of readers, never both. Checked locally where borrows are visible, guarded at runtime where they escape.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Structured parallel" /></h3>
            <p><code>parallel {'{ }'}</code> is a join point: children finish or the block fails into data. Channels drain until closed. No async/await anywhere.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Fast by construction" /></h3>
            <p>Per-function local checks, parallel compilation by module, content-hashed caches. A full build lands under five seconds.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="sec" data-sc-act="flow">
      <div className="sc-wrap">
        <pre>{"!win = ui.window(\"demo\", 800, 600)\n!label = win.add.text(\"count is 0\")\n!btn = win.add.button(\"increment\")\n!count = 0\n\nonClick(btn) {\n  /count+\n  /label.text = \"count is {count}\"   /// you change the value, the screen follows\n}\n\nui.run(win)"}</pre>
        <p className="note">No virtual DOM, no reactivity graph, no template dialect. Mutate a property and the node patches.</p>
      </div>
    </section>
    <section className="sec" id="language" data-sc-act="flow" aria-labelledby="language-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="language-h"><DotText text="Types are values." /></h2>
        </div>
        <div className="prose" style={css({ "marginBottom": "32px" })}>
          <p>There is exactly one kind of thing in zappr: values. Types are passable, returnable and storable, so generics need no special grammar — a generic is a function that takes types and returns a type, and instantiation is indistinguishable from a call.</p>
          <p>Errors are returned values, not exceptions. A mismatch never detonates at the boundary; it becomes a poison value that fails loudly where it is consumed, carrying the expected type, the actual value and the origin.</p>
        </div>
        <dl className="rows">
          <div>
            <dt>Growable numerics</dt>
            <dd><code>int</code> grows by value and never overflows; fixed widths are opt-in, and <code>as u8</code> truncates because you said so</dd>
          </div>
          <div>
            <dt>Named tuples</dt>
            <dd><code>!User = (name: str, age: int)</code> declares a struct; unions are tuples of type values, and <code>match</code> must be exhaustive</dd>
          </div>
          <div>
            <dt>Soft arity</dt>
            <dd>fewer args become <code>missingArg</code> poison, surplus lands in <code>args.rest</code> — policy is the function's</dd>
          </div>
          <div>
            <dt>Call flattening</dt>
            <dd>known calls compile to the work they were going to do, wrapper layers removed</dd>
          </div>
        </dl>
      </div>
    </section>
    <section className="sec" id="config" data-sc-act="flow" aria-labelledby="config-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="config-h"><DotText text="One config file." /></h2>
        </div>
        <div className="prose" style={css({ "marginBottom": "32px" })}>
          <p>One <code>Zappr.yaml</code>, easy to read, edit and parse. Unknown keys are errors; defaults exist but are never silent. GitHub is the registry and the same file is the lock — it pins content, not names, and every build verifies the hash it recorded.</p>
        </div>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Key</th>
                <th>What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>name</code>, <code>version</code></td>
                <td>Required; everything else is optional</td>
              </tr>
              <tr>
                <td><code>targets</code></td>
                <td>linux, windows — default is the host</td>
              </tr>
              <tr>
                <td><code>stateTtl</code></td>
                <td>How long cold UI state survives; zap warns when omitted</td>
              </tr>
              <tr>
                <td><code>autoNull</code></td>
                <td>Ergonomic optionals: padding automatic, access auto-unwraps</td>
              </tr>
              <tr>
                <td><code>sign</code>, <code>signKey</code></td>
                <td>Every artifact is Ed25519-signed by default; <code>zap verify</code> checks it</td>
              </tr>
              <tr>
                <td><code>val</code></td>
                <td>Build-time values, read verbatim as <code>zapYaml.x</code>; immutable from within code</td>
              </tr>
              <tr>
                <td><code>githubDeps</code>, <code>resolved</code></td>
                <td>Dependencies pinned by commit and tree hash, verified every build</td>
              </tr>
              <tr>
                <td><code>cli</code></td>
                <td>Custom zap commands, written in zappr, running with build privileges</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <section className="sec" id="cli" data-sc-act="flow" aria-labelledby="cli-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="cli-h"><DotText text="Familiar verbs." /></h2>
        </div>
        <pre>{"zap new my-app            /// scaffold project + Zappr.yaml\nzap run                   /// build (in-memory where possible) + execute\nzap build                 /// linux / windows, signed by default\nzap check                 /// type-check only, fast feedback\nzap test                  /// run zap/tests/test.znz and its pipeline\nzap fmt                   /// the janitor\nzap verify                /// check an artifact's Ed25519 signature\nzap copyright headers     /// stamp license headers, on explicit intent only"}</pre>
        <p className="note">One artifact per platform: native machine code, Ed25519-signed, nothing left dynamic but libc and libm.</p>
      </div>
    </section>
    <section className="close close--doc" id="contact" aria-labelledby="contact-h">
      <div className="sc-wrap">
        <h2 id="contact-h" data-sc-in=""><DotText text="Find us on GitHub." /></h2>
        <a className="cta" href="https://github.com/axiomwtf/zappr"><DotText text="github.com/axiomwtf/zappr" /></a>
      </div>
      <footer className="foot">
        <div className="sc-wrap">
          <span>© axiom</span>
          <span>zappr 0.2.2 · Rust</span>
        </div>
      </footer>
    </section>
    </main>
  );
}
