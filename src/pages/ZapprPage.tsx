export function ZapprPage() {
  return (
    <>
      <section className="sec" id="overview" aria-labelledby="overview-h">
        <h2 id="overview-h">One binary.</h2>
        <p>
          zappr is a compiled, fully native language. The tool is{" "}
          <code>zap</code>: compiler, build driver, runner, package manager and
          formatter at once. It compiles to Linux and Windows — the backend
          lowers to LLVM IR in-process and emits native machine code; the
          artifact is machine code, not an interpreter hosting packed source.
        </p>
        <p>
          Native UI is part of the language, not a bolt-on. Elements are values;
          you build them, wire events and change properties, and the screen
          follows.
        </p>
        <p>
          Memory safety comes from move semantics and ARC, and borrow safety
          from one local exclusivity law. No garbage collector, no lifetime
          annotations, no async/await, no function colors.
        </p>
      </section>
      <section className="sec" id="approach" aria-labelledby="safe-h">
        <h2 id="safe-h">Safe by law.</h2>
        <h3>Move + ARC</h3>
        <p>
          A referent cannot die while an alias exists, so dangling is impossible
          by construction. Cycles are <code>weak</code>'s job.
        </p>
        <h3>Exclusivity</h3>
        <p>
          At most one writer or any number of readers, never both. Checked
          locally where borrows are visible, guarded at runtime where they
          escape.
        </p>
        <h3>Structured parallel</h3>
        <p>
          <code>parallel {"{ }"}</code> is a join point: children finish or the
          block fails into data. Channels drain until closed. No async/await
          anywhere.
        </p>
        <h3>Fast by construction</h3>
        <p>
          Per-function local checks, parallel compilation by module,
          content-hashed caches. A full build lands under five seconds.
        </p>
      </section>
      <section className="sec" id="examples">
        <h2>Examples</h2>
        <pre>
          {
            '!win = ui.window("demo", 800, 600)\n!label = win.add.text("count is 0")\n!btn = win.add.button("increment")\n!count = 0\n\nonClick(btn) {\n  /count+\n  /label.text = "count is {count}"   /// you change the value, the screen follows\n}\n\nui.run(win)'
          }
        </pre>
        <p className="note">
          No virtual DOM, no reactivity graph, no template dialect. Mutate a
          property and the node patches.
        </p>
      </section>
      <section className="sec" id="language" aria-labelledby="language-h">
        <h2 id="language-h">Types are values.</h2>
        <p>
          There is exactly one kind of thing in zappr: values. Types are
          passable, returnable and storable, so generics need no special grammar
          — a generic is a function that takes types and returns a type, and
          instantiation is indistinguishable from a call.
        </p>
        <p>
          Errors are returned values, not exceptions. A mismatch never detonates
          at the boundary; it becomes a poison value that fails loudly where it
          is consumed, carrying the expected type, the actual value and the
          origin.
        </p>
        <dl className="rows">
          <div>
            <dt>Growable numerics</dt>
            <dd>
              <code>int</code> grows by value and never overflows; fixed widths
              are opt-in, and <code>as u8</code> truncates because you said so
            </dd>
          </div>
          <div>
            <dt>Named tuples</dt>
            <dd>
              <code>!User = (name: str, age: int)</code> declares a struct;
              unions are tuples of type values, and <code>match</code> must be
              exhaustive
            </dd>
          </div>
          <div>
            <dt>Soft arity</dt>
            <dd>
              fewer args become <code>missingArg</code> poison, surplus lands in{" "}
              <code>args.rest</code> — policy is the function's
            </dd>
          </div>
          <div>
            <dt>Call flattening</dt>
            <dd>
              known calls compile to the work they were going to do, wrapper
              layers removed
            </dd>
          </div>
        </dl>
      </section>
      <section className="sec" id="config" aria-labelledby="config-h">
        <h2 id="config-h">One config file.</h2>
        <p>
          One <code>Zappr.yaml</code>, easy to read, edit and parse. Unknown
          keys are errors; defaults exist but are never silent. GitHub is the
          registry and the same file is the lock — it pins content, not names,
          and every build verifies the hash it recorded.
        </p>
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
                <td>
                  <code>name</code>, <code>version</code>
                </td>
                <td>Required; everything else is optional</td>
              </tr>
              <tr>
                <td>
                  <code>targets</code>
                </td>
                <td>linux, windows — default is the host</td>
              </tr>
              <tr>
                <td>
                  <code>stateTtl</code>
                </td>
                <td>How long cold UI state survives; zap warns when omitted</td>
              </tr>
              <tr>
                <td>
                  <code>autoNull</code>
                </td>
                <td>
                  Ergonomic optionals: padding automatic, access auto-unwraps
                </td>
              </tr>
              <tr>
                <td>
                  <code>sign</code>, <code>signKey</code>
                </td>
                <td>
                  Every artifact is Ed25519-signed by default;{" "}
                  <code>zap verify</code> checks it
                </td>
              </tr>
              <tr>
                <td>
                  <code>val</code>
                </td>
                <td>
                  Build-time values, read verbatim as <code>zapYaml.x</code>;
                  immutable from within code
                </td>
              </tr>
              <tr>
                <td>
                  <code>githubDeps</code>, <code>resolved</code>
                </td>
                <td>
                  Dependencies pinned by commit and tree hash, verified every
                  build
                </td>
              </tr>
              <tr>
                <td>
                  <code>cli</code>
                </td>
                <td>
                  Custom zap commands, written in zappr, running with build
                  privileges
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="sec" id="cli" aria-labelledby="cli-h">
        <h2 id="cli-h">Familiar verbs.</h2>
        <pre>
          {
            "zap new my-app            /// scaffold project + Zappr.yaml\nzap run                   /// build (in-memory where possible) + execute\nzap build                 /// linux / windows, signed by default\nzap check                 /// type-check only, fast feedback\nzap test                  /// run zap/tests/test.znz and its pipeline\nzap fmt                   /// the janitor\nzap verify                /// check an artifact's Ed25519 signature\nzap copyright headers     /// stamp license headers, on explicit intent only"
          }
        </pre>
        <p className="note">
          One artifact per platform: native machine code, Ed25519-signed,
          nothing left dynamic but libc and libm.
        </p>
      </section>
    </>
  );
}
