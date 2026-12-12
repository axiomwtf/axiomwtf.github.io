import { useRef, useState } from "react";
import { css } from "../lib/css";
import { DotArc, DotLogo, DotStar, DotText } from "../components/Dots";
import { TOOLS } from "../lib/tools";
import { planIntro } from "../site/intro";
import { useSitePage } from "../site/useSitePage";

const TITLE = "poly: one build system for Rust, C/C++ and Go";
const DESCRIPTION = "poly is a build system and package manager for Rust, C/C++ and Go, with one manifest, one lock file and signed packages.";

/**
 * Markup from poly.html. The layout is unchanged; the behaviour that used to be
 * in <script> tags now lives in src/site/initSite.ts and is started by
 * useSitePage.
 */
export function PolyPage() {
  const rootRef = useRef<HTMLElement>(null);
  const [plan] = useState(() => planIntro("sub"));
  useSitePage({ kind: "doc", plan, title: TITLE, description: DESCRIPTION, rootRef });

  return (
    <main ref={rootRef}>
    <section className="hero" data-sc-act="pin" data-sc-span="1.7" aria-label="poly">
      <div className="sc-stage">
        <a className="hero__home" href="/" aria-label="Go to the axiom home page"><span>home</span></a>
        <div className="plane plane--grid" aria-hidden="true"></div>
        <div className="plane" data-sc-parallax="0.8" aria-hidden="true">
          <DotStar />
        </div>
        <div className="hero__title" data-sc-parallax="-0.4">
          <h1 style={css({ "--n": "5" })}><DotText text="poly." split /></h1>
          <div className="hero__row" aria-hidden="true">
            {TOOLS.map((tool) => <span className="tag" key={tool.href}>{tool.name}</span>)}
            {' '}
            <span className="rule"></span>
            {' '}
            <span className="tag tag--ghost">one file</span>
            <span className="tag tag--ghost">signed</span>
          </div>
        </div>
        <div className="plane" data-sc-parallax="-1.6" aria-hidden="true">
          <DotArc />
        </div>
        <div className="sc-copy sc-copy--lead hero__copy" data-sc-cue="0 0.7 0 0.45">
          <p className="sc-lede">One build system for Rust, C/C++ and Go.</p>
        </div>
      </div>
    </section>
    <section className="sec" id="overview" data-sc-act="flow" aria-labelledby="overview-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="overview-h"><DotText text="One toolchain." /></h2>
        </div>
        <div className="prose">
          <p>poly is a build system and package manager for Rust, C/C++ and Go. A project gets one manifest, <code>poly.ini</code>, and one lock file, <code>poly.lock</code>, no matter how many of the three languages it uses.</p>
          <p>It isn't a wrapper. poly drives <code>rustc</code>, <code>gcc</code>, <code>clang</code>, <code>msvc</code> and <code>go tool</code> directly, and it's meant to replace Cargo, CMake, Make and go mod rather than call them.</p>
          <p>poly replaced <a href="/jiggle">Jiggle</a>, which has been deprecated.</p>
        </div>
        <div style={css({ "marginTop": "40px" })}>
          <a className="cta" href="/polyspec.md" target="_blank" rel="noopener"><DotText text="Read the spec!" /></a>
        </div>
      </div>
    </section>
    {/* Chip merge: same act as the homepage. */}
    <section className="peak peak--swirl" id="peak" data-sc-act="pin" data-sc-span="3.2" aria-label="Build files for Cargo, CMake, Go, Ninja, MSBuild, Moon and more swirl into one poly.ini.">
      <div className="sc-stage">
        <canvas className="paint" data-paint="blue" data-ox="0.28" data-oy="0.12" aria-hidden="true"></canvas>
        <div className="pile" aria-hidden="true">
          <div className="pulse"></div>
          <div className="scan"></div>
          <span className="chip" style={css({ "--a0": "0", "--r0": "44", "--sw": "1043", "--dl": "0.05" })}>CMakeLists.txt</span>
          {' '}
          <span className="chip" style={css({ "--a0": "26", "--r0": "24", "--sw": "1098", "--dl": "0.05" })}>Cargo.toml</span>
          {' '}
          <span className="chip" style={css({ "--a0": "35", "--r0": "44", "--sw": "886", "--dl": "0.05" })}>go.mod</span>
          {' '}
          <span className="chip" style={css({ "--a0": "49", "--r0": "32", "--sw": "1100", "--dl": "0.05" })}>build.ninja</span>
          {' '}
          <span className="chip" style={css({ "--a0": "76", "--r0": "40", "--sw": "912", "--dl": "0.03" })}>project.vcxproj</span>
          {' '}
          <span className="chip" style={css({ "--a0": "82", "--r0": "44", "--sw": "970", "--dl": "0.02" })}>moon.yml</span>
          {' '}
          <span className="chip" style={css({ "--a0": "105", "--r0": "36", "--sw": "941", "--dl": "0.05" })}>Makefile</span>
          {' '}
          <span className="chip" style={css({ "--a0": "120", "--r0": "28", "--sw": "1087", "--dl": "0.01" })}>meson.build</span>
          {' '}
          <span className="chip" style={css({ "--a0": "136", "--r0": "24", "--sw": "967", "--dl": "0.05" })}>BUILD.bazel</span>
          {' '}
          <span className="chip" style={css({ "--a0": "159", "--r0": "28", "--sw": "1008", "--dl": "0.02" })}>build.gradle</span>
          {' '}
          <span className="chip" style={css({ "--a0": "178", "--r0": "40", "--sw": "964", "--dl": "0.01" })}>pom.xml</span>
          {' '}
          <span className="chip" style={css({ "--a0": "196", "--r0": "36", "--sw": "1012", "--dl": "0.0" })}>justfile</span>
          {' '}
          <span className="chip" style={css({ "--a0": "221", "--r0": "28", "--sw": "934", "--dl": "0.02" })}>Taskfile.yml</span>
          {' '}
          <span className="chip" style={css({ "--a0": "236", "--r0": "32", "--sw": "861", "--dl": "0.04" })}>SConstruct</span>
          {' '}
          <span className="chip" style={css({ "--a0": "254", "--r0": "24", "--sw": "1018", "--dl": "0.02" })}>configure.ac</span>
          {' '}
          <span className="chip" style={css({ "--a0": "271", "--r0": "36", "--sw": "1021", "--dl": "0.01" })}>Cargo.lock</span>
          {' '}
          <span className="chip" style={css({ "--a0": "295", "--r0": "44", "--sw": "950", "--dl": "0.0" })}>go.sum</span>
          {' '}
          <span className="chip" style={css({ "--a0": "298", "--r0": "44", "--sw": "1043", "--dl": "0.05" })}>build.rs</span>
          {' '}
          <span className="chip" style={css({ "--a0": "316", "--r0": "40", "--sw": "1074", "--dl": "0.02" })}>CMakePresets.json</span>
          {' '}
          <span className="chip" style={css({ "--a0": "334", "--r0": "36", "--sw": "883", "--dl": "0.04" })}>Directory.Build.props</span>
          <div className="onefile">
            <b>poly.ini</b>
            <span>One manifest for every language.</span>
          </div>
        </div>
        <h2 className="sc-copy sc-display sc-display--md peak__a" data-sc-cue="0.02 0.36 0.15 0.3"><DotText text="One tool." /></h2>
        <h2 className="sc-copy sc-display sc-display--lg peak__b" data-sc-cue="0.58 1 0.3 0"><DotText text="One manifest, one lock file, one package." /></h2>
      </div>
    </section>
    <section className="approach approach--doc" id="approach" data-autorun="" data-sc-act="pan" data-sc-span="2.2" aria-labelledby="principles-h">
      <div className="sc-stage">
        <canvas className="paint" data-paint="dark" data-ox="0.8" data-oy="0.14" aria-hidden="true"></canvas>
        <div className="sc-wrap approach__head">
          <h2 id="principles-h" className="sc-display sc-display--xl"><DotText text="Principles." /></h2>
        </div>
        <div className="rail" data-sc-pan="0.05">
          <article className="principle">
            <h3><DotText text="Native, not a wrapper" /></h3>
            <p>poly calls the compilers itself. It resolves dependencies, builds the graph, compiles incrementally and links.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Minimal config" /></h3>
            <p>One INI file that's easy to read, edit and parse.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Signed packages" /></h3>
            <p>Every package is a signed vfsx archive, checked before it's extracted.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Unix-y" /></h3>
            <p>Familiar commands that are fast and compose well.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="sec" id="config" data-sc-act="flow" aria-labelledby="config-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="config-h"><DotText text="Plain INI." /></h2>
        </div>
        <pre>{"[project]\nname = my-app\nversion = 1.0.0\n\n[target.lib]\nlanguage = rust\ntype = lib\nsources = src/lib.rs\n\n[target.crypto]\nlanguage = c\ntype = static-lib\nsources = src/crypto/*.c, src/crypto/*.h\ncompiler = clang\nflags = -O3, -Wall\n\n[target.server]\nlanguage = go\ntype = bin\nsources = cmd/server/*.go\ncgo = true\n\n[dependencies.rust]\nserde = 1.0\ntokio = 1.0|full\n\n[dependencies.c]\nopenssl = 3.0|poly\nlibz = 1.2|system\n\n[dependencies.go]\ngithub.com/gorilla/mux = 1.8"}</pre>
        <dl className="rows">
          <div>
            <dt>Sections</dt>
            <dd>Dots make a hierarchy, so <code>[target.lib]</code> is the target "lib" and <code>[build.profiles.release]</code> is nested.</dd>
          </div>
          <div>
            <dt>Arrays</dt>
            <dd>Comma-separated: <code>flags = -O3, -Wall</code>.</dd>
          </div>
          <div>
            <dt>Metadata</dt>
            <dd>A pipe adds details to a value. <code>tokio = 1.0|full</code> turns on the "full" features, and <code>openssl = 3.0|poly</code> pulls from the poly registry.</dd>
          </div>
          <div>
            <dt>Sources</dt>
            <dd>Dependencies can come from <code>poly</code> (the signed registry), <code>system</code> (through pkg-config), <code>git</code> or <code>path</code>.</dd>
          </div>
        </dl>
      </div>
    </section>
    <section className="sec" id="dependencies" data-sc-act="flow" aria-labelledby="dependencies-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="dependencies-h"><DotText text="One lock file." /></h2>
        </div>
        <div className="prose">
          <p>Dependencies for all three languages are resolved together and recorded in a single <code>poly.lock</code>, with a checksum and a signature for each one.</p>
        </div>
        <pre>{"poly add rust:serde\npoly add c:openssl\npoly remove go:github.com/lib/pq\npoly update                # everything\npoly update rust:tokio     # one dependency\npoly outdated\npoly tree\npoly lock"}</pre>
      </div>
    </section>
    <section className="sec" id="build" data-sc-act="flow" aria-labelledby="build-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="build-h"><DotText text="No wrappers." /></h2>
        </div>
        <dl className="rows">
          <div>
            <dt>Rust</dt>
            <dd>Calls <code>rustc</code> directly. poly works out the crate graph by reading the sources, handles features and cfg itself, and tracks dependencies for incremental builds.</dd>
          </div>
          <div>
            <dt>C / C++</dt>
            <dd>Detects <code>gcc</code>, <code>clang</code> or <code>msvc</code>. Source lists and globs come from <code>poly.ini</code>, headers are scanned so changes trigger rebuilds, and pkg-config is used for system dependencies only.</dd>
          </div>
          <div>
            <dt>Go</dt>
            <dd>Calls <code>go tool compile</code> and <code>go tool link</code>. Modules are read from <code>poly.ini</code> and no go.mod is used. It handles vendoring and CGO.</dd>
          </div>
        </dl>
        <div className="prose" style={css({ "marginTop": "32px" })}>
          <p><strong>Cross-compiles by default.</strong> Every <code>poly build</code> produces binaries for both Windows and Linux. There's no flag to pick just one OS. Artifacts go to <code>dist/{'{'}profile{'}'}/</code>, organized by platform, and the build finishes with one combined vfsx package at the <code>dist/</code> root.</p>
        </div>
        <pre>{"poly build                          # all targets, Windows + Linux\npoly build --release                # release profile\npoly clean"}</pre>
        <p className="note">Output: <code>dist/{'{'}name{'}'}-{'{'}version{'}'}-{'{'}profile{'}'}.vfsx.tar.zst</code>. The per-profile build tree is removed once the package is written (<code>--no-package</code> keeps it).</p>
      </div>
    </section>
    <section className="sec" id="signing" data-sc-act="flow" aria-labelledby="signing-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="signing-h"><DotText text="Signed by default." /></h2>
        </div>
        <div className="prose">
          <p>A poly package is one <a href="/vfsx">vfsx</a> archive, like <code>my-app-1.0.0-release.vfsx.tar.zst</code>. It holds the source, the lock file, a signed manifest, and one executable per platform. Each executable contains every language the package uses, so there are no per-language binaries to install.</p>
          <p>Packages are verified before they're extracted, and signing is on by default.</p>
        </div>
        <pre>{"[vfsx]\nsign = true\nkeyfile = ~/.poly/private.pem\nverify = true\ntrustStore = ~/.poly/trust/"}</pre>
        <pre>{"poly sign\npoly verify\npoly trust add axiomwtf\npoly trust list\npoly trust remove <key>"}</pre>
      </div>
    </section>
    <section className="sec" id="tooling" data-sc-act="flow" aria-labelledby="tooling-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="tooling-h"><DotText text="Toolbox." /></h2>
        </div>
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
                <td>Finds tests across languages and prints one output format. Supports coverage and benchmarks.</td>
              </tr>
              <tr>
                <td>Lint and format</td>
                <td><code>poly lint</code>, <code>poly fmt</code></td>
                <td>Runs clippy, clang-tidy and golangci-lint, and formats with rustfmt, clang-format and gofmt. Clippy gets the same camelCase allowance as builds. clang-tidy's naming check stays off unless the project enables it.</td>
              </tr>
              <tr>
                <td>Docs</td>
                <td>
                  <code>poly doc</code>
                </td>
                <td>Generates documentation for every language, and can serve it locally.</td>
              </tr>
              <tr>
                <td>Toolchains</td>
                <td>
                  <code>poly toolchain</code>
                </td>
                <td>Installs several Rust, Go and compiler versions and pins one per project.</td>
              </tr>
              <tr>
                <td>Cross-compiling</td>
                <td>Automatic</td>
                <td>poly builds for Windows and Linux by default. Artifacts go to <code>dist/{'{'}profile{'}'}/{'{'}platform{'}'}/</code> and the build ends with one combined vfsx package.</td>
              </tr>
              <tr>
                <td>CI</td>
                <td>
                  <code>poly ci</code>
                </td>
                <td>Generates GitHub Actions, GitLab CI or Dockerfile configs from poly.ini.</td>
              </tr>
              <tr>
                <td>Security</td>
                <td><code>poly audit</code>, <code>poly sbom</code></td>
                <td>Checks for known vulnerabilities and generates an SBOM in SPDX or CycloneDX.</td>
              </tr>
              <tr>
                <td>Migration</td>
                <td>
                  <code>poly migrate</code>
                </td>
                <td>Converts Cargo.toml, go.mod and CMakeLists.txt into poly.ini.</td>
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
                <td><code>[plugins]</code>, <code>[hooks]</code></td>
                <td>Adds custom build steps and runs scripts before or after builds and tests.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <section className="sec" id="roadmap" data-sc-act="flow" aria-labelledby="roadmap-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="roadmap-h"><DotText text="Roadmap." /></h2>
        </div>
        <dl className="rows">
          <div>
            <dt>1. Core</dt>
            <dd>The poly.ini parser, poly.lock generation, a SAT-based dependency resolver, basic rustc, gcc and go drivers, a simple task graph and a basic cache.</dd>
          </div>
          <div>
            <dt>2. Languages</dt>
            <dd>Full Rust, C/C++ and Go drivers, plus unified linker orchestration.</dd>
          </div>
          <div>
            <dt>3. Integrations</dt>
            <dd>vfsx signing and verification, and the package registry client.</dd>
          </div>
          <div>
            <dt>4. Developer experience</dt>
            <dd>Test runner, linting and formatting, docs, shell completion and IDE integration.</dd>
          </div>
          <div>
            <dt>5. Advanced</dt>
            <dd>Toolchain management, cross-compilation, CI generation, migration tools and plugins.</dd>
          </div>
          <div>
            <dt>6. Registry</dt>
            <dd>The crates.io registry, package analytics, private registries and binary distribution.</dd>
          </div>
          <div>
            <dt>Later</dt>
            <dd>Possibly more languages, such as Zig, Nim, Java/Kotlin and JavaScript/TypeScript.</dd>
          </div>
        </dl>
      </div>
    </section>
    <section className="close close--doc" id="contact" aria-labelledby="contact-h">
      <div className="sc-wrap">
        <h2 id="contact-h" data-sc-in=""><DotText text="Find us on GitHub." /></h2>
        <a className="cta" href="https://github.com/axiomwtf/poly"><DotText text="github.com/axiomwtf/poly" /></a>
      </div>
      <footer className="foot">
        <div className="sc-wrap">
          <span>© axiom</span>
          <span>poly 0.2.1 · Rust</span>
        </div>
      </footer>
    </section>
    </main>
  );
}
