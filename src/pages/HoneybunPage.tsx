export function HoneybunPage() {
  return (
    <>
      <section className="sec" id="overview" aria-labelledby="overview-h">
        <h2 id="overview-h">One binary.</h2>
        <p>
          honeybun is a single static binary, <code>honey</code>, that carries
          the whole JavaScript dev workflow: a package manager, a runtime, a
          bundler, a minifier and a test runner. TypeScript is native —
          transpiled with the Oxc parser. No type-checking; use tsc for that.
        </p>
        <p>
          Packages land in a flat <code>.cinm/</code> store with{" "}
          <code>honey.lock</code>. The same version is hard-linked across
          projects, and <code>node_modules</code> stays a symlink, so existing
          tooling keeps working.
        </p>
        <p>
          A persistent daemon holds a warm V8 isolate, so every{" "}
          <code>honey run</code> is an IPC round trip instead of an engine
          start. Warm, it is up to 8.4x faster than Bun — and warm runs are the
          runs you actually have.
        </p>
      </section>
      <section className="sec" id="approach" aria-labelledby="warm-h">
        <h2 id="warm-h">Always warm.</h2>
        <h3>A resident daemon</h3>
        <p>
          The daemon keeps the engine alive. Every run is an IPC round trip, not
          a start-up.
        </p>
        <h3>Snapshot init</h3>
        <p>
          A build-time V8 context snapshot makes even a fresh engine cheap, and
          the snapshot ships inside the binary.
        </p>
        <h3>mtime-validated</h3>
        <p>
          The module cache re-validates each cached file with one stat, edits
          picked up instantly.
        </p>
        <h3>Watch in the daemon</h3>
        <p>
          Both <code>run --watch</code> and <code>build --watch</code> live in
          the daemon, event-driven (inotify on Linux, kqueue on macOS), no
          polling.
        </p>
      </section>
      <section className="sec" id="examples">
        <h2>Examples</h2>
        <pre>
          {
            "honey install                                    # install dependencies (npm registry)\nhoney run main.tsx                                # run TS directly, warm daemon\nhoney add react react-dom dayjs                   # install into .cinm/ + honey.lock\nhoney build src/main.tsx -o dist/                 # bundle with tree-shaking\nhoney build src/main.tsx -p                       # production: minify + defines\nhoney test                                        # vitest-style suites, warm runner"
          }
        </pre>
        <p className="note">
          Real <code>node_modules</code> resolves too, so existing projects just
          run.
        </p>
      </section>
      <section className="sec" id="why" aria-labelledby="why-h">
        <h2 id="why-h">What it replaces.</h2>
        <p>
          Every part is written from scratch in Rust on upstream V8 — no Bun
          code, no Zig, nothing forked. Bundles inline relative and bare
          imports, prune unused exports, extract CSS, and emit sourcemaps; the
          test runner reads vitest-style files and reports per-file timings.
        </p>
        <dl className="rows">
          <div>
            <dt>npm / npx</dt>
            <dd>
              <code>honey install</code>, <code>honey add</code> and{" "}
              <code>honey remove</code> manage packages straight from the
              registry into the store; <code>honey migrate</code> imports
              existing package.json and lockfiles
            </dd>
          </div>
          <div>
            <dt>node</dt>
            <dd>
              <code>honey run</code> executes JS and TS on V8, with{" "}
              <code>node:</code> builtins and CommonJS or ESM
            </dd>
          </div>
          <div>
            <dt>esbuild / vite</dt>
            <dd>
              <code>honey build</code> bundles, minifies and sourcemaps; watch
              mode rebuilds in the daemon, warm
            </dd>
          </div>
          <div>
            <dt>vitest</dt>
            <dd>
              <code>honey test</code> runs the whole suite in the warm engine,
              one report per run
            </dd>
          </div>
          <div>
            <dt>tsc</dt>
            <dd>
              not replaced — Oxc transpiles types away; full type-checking stays
              with tsc
            </dd>
          </div>
          <div>
            <dt>hxney</dt>
            <dd>
              one-off package executor (npx/bunx equivalent);{" "}
              <code>hxney npm</code> proxies a bundled npm, bare{" "}
              <code>hxney</code> opens a JS shell
            </dd>
          </div>
        </dl>
      </section>
    </>
  );
}
