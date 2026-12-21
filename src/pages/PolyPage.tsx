export function PolyPage() {
  return (
    <>
      <section className="sec" id="overview" aria-labelledby="overview-h">
        <h2 id="overview-h">One toolchain.</h2>
        <p>
          poly is a build system and package manager for Rust, C/C++ and Go. A
          project gets one manifest, <code>poly.ini</code>, and one lock file,{" "}
          <code>poly.lock</code>, no matter how many of the three languages it
          uses.
        </p>
        <p>
          It isn't a wrapper. poly drives <code>rustc</code>, <code>gcc</code>,{" "}
          <code>clang</code>, <code>msvc</code> and <code>go tool</code>{" "}
          directly, and it's meant to replace Cargo, CMake, Make and go mod
          rather than call them.
        </p>
        <p>
          poly replaced <a href="/jiggle">Jiggle</a>, which has been deprecated.
        </p>
      </section>
      <section className="sec" id="approach" aria-labelledby="principles-h">
        <h2 id="principles-h">Principles.</h2>
        <h3>Native, not a wrapper</h3>
        <p>
          poly calls the compilers itself. It resolves dependencies, builds the
          graph, compiles incrementally and links.
        </p>
        <h3>Minimal config</h3>
        <p>One INI file that's easy to read, edit and parse.</p>
        <h3>Signed packages</h3>
        <p>
          Every package is a signed vfsx archive, checked before it's extracted.
        </p>
        <h3>Unix-y</h3>
        <p>Familiar commands that are fast and compose well.</p>
      </section>
      <section className="sec" id="config" aria-labelledby="config-h">
        <h2 id="config-h">Plain INI.</h2>
        <pre>
          {
            "[project]\nname = my-app\nversion = 1.0.0\n\n[target.lib]\nlanguage = rust\ntype = lib\nsources = src/lib.rs\n\n[target.crypto]\nlanguage = c\ntype = static-lib\nsources = src/crypto/*.c, src/crypto/*.h\ncompiler = clang\nflags = -O3, -Wall\n\n[target.server]\nlanguage = go\ntype = bin\nsources = cmd/server/*.go\ncgo = true\n\n[dependencies.rust]\nserde = 1.0\ntokio = 1.0|full\n\n[dependencies.c]\nopenssl = 3.0|poly\nlibz = 1.2|system\n\n[dependencies.go]\ngithub.com/gorilla/mux = 1.8"
          }
        </pre>
        <dl className="rows">
          <div>
            <dt>Sections</dt>
            <dd>
              Dots make a hierarchy, so <code>[target.lib]</code> is the target
              "lib" and <code>[build.profiles.release]</code> is nested.
            </dd>
          </div>
          <div>
            <dt>Arrays</dt>
            <dd>
              Comma-separated: <code>flags = -O3, -Wall</code>.
            </dd>
          </div>
          <div>
            <dt>Metadata</dt>
            <dd>
              A pipe adds details to a value. <code>tokio = 1.0|full</code>{" "}
              turns on the "full" features, and <code>openssl = 3.0|poly</code>{" "}
              pulls from the poly registry.
            </dd>
          </div>
          <div>
            <dt>Sources</dt>
            <dd>
              Dependencies can come from <code>poly</code> (the signed
              registry), <code>system</code> (through pkg-config),{" "}
              <code>git</code> or <code>path</code>.
            </dd>
          </div>
        </dl>
      </section>
      <section
        className="sec"
        id="dependencies"
        aria-labelledby="dependencies-h"
      >
        <h2 id="dependencies-h">One lock file.</h2>
        <p>
          Dependencies for all three languages are resolved together and
          recorded in a single <code>poly.lock</code>, with a checksum and a
          signature for each one.
        </p>
        <pre>
          {
            "poly add rust:serde\npoly add c:openssl\npoly remove go:github.com/lib/pq\npoly update                # everything\npoly update rust:tokio     # one dependency\npoly outdated\npoly tree\npoly lock"
          }
        </pre>
      </section>
      <section className="sec" id="build" aria-labelledby="build-h">
        <h2 id="build-h">No wrappers.</h2>
        <dl className="rows">
          <div>
            <dt>Rust</dt>
            <dd>
              Calls <code>rustc</code> directly. poly works out the crate graph
              by reading the sources, handles features and cfg itself, and
              tracks dependencies for incremental builds.
            </dd>
          </div>
          <div>
            <dt>C / C++</dt>
            <dd>
              Detects <code>gcc</code>, <code>clang</code> or <code>msvc</code>.
              Source lists and globs come from <code>poly.ini</code>, headers
              are scanned so changes trigger rebuilds, and pkg-config is used
              for system dependencies only.
            </dd>
          </div>
          <div>
            <dt>Go</dt>
            <dd>
              Calls <code>go tool compile</code> and <code>go tool link</code>.
              Modules are read from <code>poly.ini</code> and no go.mod is used.
              It handles vendoring and CGO.
            </dd>
          </div>
        </dl>
        <p>
          <strong>Cross-compiles by default.</strong> Every{" "}
          <code>poly build</code> produces binaries for both Windows and Linux.
          There's no flag to pick just one OS. Artifacts go to{" "}
          <code>
            dist/{"{"}profile{"}"}/
          </code>
          , organized by platform, and the build finishes with one combined vfsx
          package at the <code>dist/</code> root.
        </p>
        <pre>
          {
            "poly build                          # all targets, Windows + Linux\npoly build --release                # release profile\npoly clean"
          }
        </pre>
        <p className="note">
          Output:{" "}
          <code>
            dist/{"{"}name{"}"}-{"{"}version{"}"}-{"{"}profile{"}"}.vfsx.tar.zst
          </code>
          . The per-profile build tree is removed once the package is written (
          <code>--no-package</code> keeps it).
        </p>
      </section>
      <section className="sec" id="signing" aria-labelledby="signing-h">
        <h2 id="signing-h">Signed by default.</h2>
        <p>
          A poly package is one <a href="/vfsx">vfsx</a> archive, like{" "}
          <code>my-app-1.0.0-release.vfsx.tar.zst</code>. It holds the source,
          the lock file, a signed manifest, and one executable per platform.
          Each executable contains every language the package uses, so there are
          no per-language binaries to install.
        </p>
        <p>
          Packages are verified before they're extracted, and signing is on by
          default.
        </p>
        <pre>
          {
            "[vfsx]\nsign = true\nkeyfile = ~/.poly/private.pem\nverify = true\ntrustStore = ~/.poly/trust/"
          }
        </pre>
        <pre>
          {
            "poly sign\npoly verify\npoly trust add axiomwtf\npoly trust list\npoly trust remove <key>"
          }
        </pre>
      </section>
      <section className="sec" id="tooling" aria-labelledby="tooling-h">
        <h2 id="tooling-h">Toolbox.</h2>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Area</th>
                <th>Commands</th>
                <th>What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Test</td>
                <td>
                  <code>poly test</code>
                </td>
                <td>
                  Finds tests across languages and prints one output format.
                  Supports coverage and benchmarks.
                </td>
              </tr>
              <tr>
                <td>Lint and format</td>
                <td>
                  <code>poly lint</code>, <code>poly fmt</code>
                </td>
                <td>
                  Runs clippy, clang-tidy and golangci-lint, and formats with
                  rustfmt, clang-format and gofmt. Clippy gets the same
                  camelCase allowance as builds. clang-tidy's naming check stays
                  off unless the project enables it.
                </td>
              </tr>
              <tr>
                <td>Docs</td>
                <td>
                  <code>poly doc</code>
                </td>
                <td>
                  Generates documentation for every language, and can serve it
                  locally.
                </td>
              </tr>
              <tr>
                <td>Toolchains</td>
                <td>
                  <code>poly toolchain</code>
                </td>
                <td>
                  Installs several Rust, Go and compiler versions and pins one
                  per project.
                </td>
              </tr>
              <tr>
                <td>Cross-compiling</td>
                <td>Automatic</td>
                <td>
                  poly builds for Windows and Linux by default. Artifacts go to{" "}
                  <code>
                    dist/{"{"}profile{"}"}/{"{"}platform{"}"}/
                  </code>{" "}
                  and the build ends with one combined vfsx package.
                </td>
              </tr>
              <tr>
                <td>CI</td>
                <td>
                  <code>poly ci</code>
                </td>
                <td>
                  Generates GitHub Actions, GitLab CI or Dockerfile configs from
                  poly.ini.
                </td>
              </tr>
              <tr>
                <td>Security</td>
                <td>
                  <code>poly audit</code>, <code>poly sbom</code>
                </td>
                <td>
                  Checks for known vulnerabilities and generates an SBOM in SPDX
                  or CycloneDX.
                </td>
              </tr>
              <tr>
                <td>Migration</td>
                <td>
                  <code>poly migrate</code>
                </td>
                <td>
                  Converts Cargo.toml, go.mod and CMakeLists.txt into poly.ini.
                </td>
              </tr>
              <tr>
                <td>Cache</td>
                <td>
                  <code>poly cache stats</code>
                </td>
                <td>Keeps a local build cache and can share one remotely.</td>
              </tr>
              <tr>
                <td>Plugins and hooks</td>
                <td>
                  <code>[plugins]</code>, <code>[hooks]</code>
                </td>
                <td>
                  Adds custom build steps and runs scripts before or after
                  builds and tests.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="sec" id="roadmap" aria-labelledby="roadmap-h">
        <h2 id="roadmap-h">Roadmap.</h2>
        <dl className="rows">
          <div>
            <dt>1. Core</dt>
            <dd>
              The poly.ini parser, poly.lock generation, a SAT-based dependency
              resolver, basic rustc, gcc and go drivers, a simple task graph and
              a basic cache.
            </dd>
          </div>
          <div>
            <dt>2. Languages</dt>
            <dd>
              Full Rust, C/C++ and Go drivers, plus unified linker
              orchestration.
            </dd>
          </div>
          <div>
            <dt>3. Integrations</dt>
            <dd>
              vfsx signing and verification, and the package registry client.
            </dd>
          </div>
          <div>
            <dt>4. Developer experience</dt>
            <dd>
              Test runner, linting and formatting, docs, shell completion and
              IDE integration.
            </dd>
          </div>
          <div>
            <dt>5. Advanced</dt>
            <dd>
              Toolchain management, cross-compilation, CI generation, migration
              tools and plugins.
            </dd>
          </div>
          <div>
            <dt>6. Registry</dt>
            <dd>
              The crates.io registry, package analytics, private registries and
              binary distribution.
            </dd>
          </div>
          <div>
            <dt>Later</dt>
            <dd>
              Possibly more languages, such as Zig, Nim, Java/Kotlin and
              JavaScript/TypeScript.
            </dd>
          </div>
        </dl>
      </section>
    </>
  );
}
