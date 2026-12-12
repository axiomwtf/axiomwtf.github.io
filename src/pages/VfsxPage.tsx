import { useRef, useState } from "react";
import { css } from "../lib/css";
import { DotArc, DotLogo, DotStar, DotText } from "../components/Dots";
import { TOOLS } from "../lib/tools";
import { planIntro } from "../site/intro";
import { useSitePage } from "../site/useSitePage";

const TITLE = "vfsx: signed folder archives";
const DESCRIPTION = "vfsx packs a folder into a single signed archive that anyone can verify.";

/**
 * Markup from vfsx.html. The layout is unchanged; the behaviour that used to be
 * in <script> tags now lives in src/site/initSite.ts and is started by
 * useSitePage.
 */
export function VfsxPage() {
  const rootRef = useRef<HTMLElement>(null);
  const [plan] = useState(() => planIntro("sub"));
  useSitePage({ kind: "doc", plan, title: TITLE, description: DESCRIPTION, rootRef });

  return (
    <main ref={rootRef}>
    <section className="hero" data-sc-act="pin" data-sc-span="1.7" aria-label="vfsx">
      <div className="sc-stage">
        <a className="hero__home" href="/" aria-label="Go to the axiom home page"><span>home</span></a>
        <div className="plane plane--grid" aria-hidden="true"></div>
        <div className="plane" data-sc-parallax="0.8" aria-hidden="true">
          <DotStar />
        </div>
        <div className="hero__title" data-sc-parallax="-0.4">
          <h1 style={css({ "--n": "5" })}><DotText text="vfsx." split /></h1>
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
          <p className="sc-lede">Pack a folder into one signed archive.</p>
        </div>
      </div>
    </section>
    <section className="sec" id="overview" data-sc-act="flow" aria-labelledby="overview-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="overview-h"><DotText text="Verifiable archives." /></h2>
        </div>
        <div className="prose">
          <p>vfsx packs a directory into a <code>.vfsx.tar.*</code> file that carries its own Ed25519 signature, manifest and index. Checking it takes one command.</p>
          <p><code>.vfsx</code> is part of the name, as in <code>dir.vfsx.tar.zst</code>, so you can always tell it apart from an ordinary tarball.</p>
        </div>
        <div style={css({ "marginTop": "40px" })}>
          <a className="cta" href="/vfsxspec.md" target="_blank" rel="noopener"><DotText text="Read the spec!" /></a>
        </div>
      </div>
    </section>
    {/* Chip merge: same act as the homepage. */}
    <section className="peak" id="peak" data-sc-act="pin" data-sc-span="3.2" aria-label="Every file in the folder, signed one time.">
      <div className="sc-stage">
        <canvas className="paint" data-paint="blue" data-ox="0.72" data-oy="0.12" aria-hidden="true"></canvas>
        <div className="pile" aria-hidden="true">
          <div className="pulse"></div>
          <div className="scan"></div>
          <span className="chip" style={css({ "--dx": "24", "--dy": "-36", "--r": "-7", "--o": ".1", "--z": "1.2" })}>Cargo.toml</span>
          {' '}
          <span className="chip" style={css({ "--dx": "42", "--dy": "-26", "--r": "5", "--o": ".55", "--z": "-.8" })}>Cargo.lock</span>
          {' '}
          <span className="chip" style={css({ "--dx": "46", "--dy": "-4", "--r": "-4", "--o": ".3", "--z": "1.6" })}>CMakeLists.txt</span>
          {' '}
          <span className="chip" style={css({ "--dx": "40", "--dy": "18", "--r": "8", "--o": ".8", "--z": "-1.2" })}>Makefile</span>
          {' '}
          <span className="chip" style={css({ "--dx": "30", "--dy": "34", "--r": "-6", "--o": ".2", "--z": ".9" })}>go.mod</span>
          {' '}
          <span className="chip" style={css({ "--dx": "8", "--dy": "38", "--r": "4", "--o": ".65", "--z": "-1.5" })}>go.sum</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-16", "--dy": "37", "--r": "-9", "--o": ".4", "--z": "1.1" })}>.gitignore</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-36", "--dy": "34", "--r": "6", "--o": ".9", "--z": "-.6" })}>.gitattributes</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-46", "--dy": "12", "--r": "-5", "--o": ".05", "--z": "1.4" })}>build.rs</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-45", "--dy": "-8", "--r": "7", "--o": ".5", "--z": "-1" })}>manifest.json</span>
          {' '}
          <span className="chip" style={css({ "--dx": "14", "--dy": "-18", "--r": "-3", "--o": ".75", "--z": ".7" })}>checksums.txt</span>
          {' '}
          <span className="chip" style={css({ "--dx": "22", "--dy": "12", "--r": "9", "--o": ".15", "--z": "-1.3" })}>signature.sig</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-26", "--dy": "18", "--r": "-8", "--o": ".6", "--z": "1.5" })}>config.cmake</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-12", "--dy": "23", "--r": "4", "--o": ".35", "--z": "-.7" })}>vendor/</span>
          {' '}
          <span className="chip" style={css({ "--dx": "30", "--dy": "-30", "--r": "-5", "--o": "0.05", "--z": "-1.4" })}>package.json</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-30", "--dy": "-26", "--r": "6", "--o": "0.42", "--z": "1.3" })}>tsconfig.json</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-40", "--dy": "-20", "--r": "-8", "--o": "0.79", "--z": "-0.9" })}>Dockerfile</span>
          {' '}
          <span className="chip" style={css({ "--dx": "36", "--dy": "26", "--r": "5", "--o": "0.26", "--z": "1.1" })}>requirements.txt</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-6", "--dy": "-34", "--r": "4", "--o": "0.63", "--z": "-0.5" })}>pyproject.toml</span>
          {' '}
          <span className="chip" style={css({ "--dx": "18", "--dy": "-30", "--r": "-6", "--o": "0.10", "--z": "1.5" })}>.DS_Store</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-20", "--dy": "-30", "--r": "7", "--o": "0.47", "--z": "-1.4" })}>index.db</span>
          {' '}
          <span className="chip" style={css({ "--dx": "44", "--dy": "-16", "--r": "-3", "--o": "0.84", "--z": "1.3" })}>lock.pid</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-44", "--dy": "26", "--r": "6", "--o": "0.31", "--z": "-0.9" })}>.eslintrc</span>
          {' '}
          <span className="chip" style={css({ "--dx": "2", "--dy": "30", "--r": "-5", "--o": "0.68", "--z": "1.1" })}>setup.py</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-34", "--dy": "-12", "--r": "4", "--o": "0.15", "--z": "-0.5" })}>Makefile.am</span>
          {' '}
          <span className="chip" style={css({ "--dx": "26", "--dy": "26", "--r": "-7", "--o": "0.52", "--z": "1.5" })}>README.md</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-14", "--dy": "10", "--r": "8", "--o": "0.89", "--z": "-1.4" })}>.env</span>
          {' '}
          <span className="chip" style={css({ "--dx": "12", "--dy": "-8", "--r": "-4", "--o": "0.36", "--z": "1.3" })}>cache/</span>
          <div className="onefile">
            <b>project.vfsx.tar.zst</b>
            <span>Signed, indexed, nothing alongside it.</span>
          </div>
        </div>
        <h2 className="sc-copy sc-display sc-display--md peak__a" data-sc-cue="0.02 0.36 0.15 0.3"><DotText text="One signature." /></h2>
        <h2 className="sc-copy sc-display sc-display--lg peak__b" data-sc-cue="0.58 1 0.3 0"><DotText text="A folder goes in, one archive comes out." /></h2>
      </div>
    </section>
    <section className="approach approach--doc" id="approach" data-autorun="" data-sc-act="pan" data-sc-span="2.2" aria-labelledby="format-h">
      <div className="sc-stage">
        <canvas className="paint" data-paint="dark" data-ox="0.24" data-oy="0.1" aria-hidden="true"></canvas>
        <div className="sc-wrap approach__head">
          <h2 id="format-h" className="sc-display sc-display--xl"><DotText text="One file." /></h2>
        </div>
        <div className="rail" data-sc-pan="0.05">
          <article className="principle">
            <h3><DotText text="Signed" /></h3>
            <p>One Ed25519 signature covers every byte.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Indexed" /></h3>
            <p>A content-addressed manifest and index allow random access and hash checks.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Compact" /></h3>
            <p>Identical files are stored once inside the archive.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Incremental" /></h3>
            <p>A delta archive only stores what its base doesn't already have.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="sec" data-sc-act="flow">
      <div className="sc-wrap">
        <pre>{"vfsx create ./project -o project.vfsx.tar.zst   # makes your key on first run\nvfsx key export -o mykey.vfsx                   # give this to others\nvfsx verify project.vfsx.tar.zst -k mykey.vfsx  # they check your archive"}</pre>
        <p className="note">zstd is the default. Pass <code>-c xz</code> or <code>-c gzip</code> to use something else.</p>
      </div>
    </section>
    <section className="sec" id="delta" data-sc-act="flow" aria-labelledby="delta-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="delta-h"><DotText text="Base and delta." /></h2>
        </div>
        <div className="prose" style={css({ "marginBottom": "32px" })}>
          <p>Files that haven't changed are referenced by hash and never copied again.</p>
        </div>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Step</th>
                <th>Command</th>
                <th>What happens</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Create a delta</td>
                <td>
                  <code>vfsx create --base base.vfsx.tar.zst</code>
                </td>
                <td>The new archive points to the base by hash and stores only new or changed files.</td>
              </tr>
              <tr>
                <td>Extract</td>
                <td>
                  <code>vfsx extract delta.vfsx.tar.zst --base base.vfsx.tar.zst</code>
                </td>
                <td>The signed manifest records the base's hash, so the wrong base is rejected.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <section className="sec" id="keys" data-sc-act="flow" aria-labelledby="keys-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="keys-h"><DotText text="Your key." /></h2>
        </div>
        <div className="prose" style={css({ "marginBottom": "32px" })}>
          <p>The first <code>vfsx create</code> generates an Ed25519 identity in <code>~/.config/vfsx/keys/</code>. Export the public half as a <code>.vfsx</code> file to share it.</p>
        </div>
        <dl className="rows">
          <div>
            <dt>Generate</dt>
            <dd><code>vfsx key gen [--force]</code> creates identity.pub and identity.priv</dd>
          </div>
          <div>
            <dt>Export</dt>
            <dd><code>vfsx key export -o mykey.vfsx --owner "alice@laptop"</code> writes the public key plus details</dd>
          </div>
          <div>
            <dt>Import</dt>
            <dd><code>vfsx key import mykey.vfsx</code> trusts a key so you don't need <code>-k</code> later</dd>
          </div>
          <div>
            <dt>Verify</dt>
            <dd><code>vfsx verify archive.vfsx.tar.zst -k mykey.vfsx</code> checks the signature and every hash</dd>
          </div>
        </dl>
      </div>
    </section>
    <section className="sec" id="cli" data-sc-act="flow" aria-labelledby="cli-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="cli-h"><DotText text="Eight commands." /></h2>
        </div>
        <pre>{"vfsx create  [DIR] [-o OUTPUT] [-c ZSTD|XZ|GZIP] [--level N] [--base ARCHIVE] [--follow-links]\nvfsx extract ARCHIVE [-C DIR] [--force] [--base ARCHIVE] [-k KEY]\nvfsx list    ARCHIVE [--json] [--detail]\nvfsx verify  ARCHIVE [-k KEY]\nvfsx key gen [--force]\nvfsx key export [-o FILE] [--owner NAME]\nvfsx key import KEY\nvfsx key show"}</pre>
        <p className="note">By default it archives the current folder with zstd at level 3.</p>
      </div>
    </section>
    <section className="close close--doc" id="contact" aria-labelledby="contact-h">
      <div className="sc-wrap">
        <h2 id="contact-h" data-sc-in=""><DotText text="Find us on GitHub." /></h2>
        <a className="cta" href="https://github.com/axiomwtf/vfsx"><DotText text="github.com/axiomwtf/vfsx" /></a>
      </div>
      <footer className="foot">
        <div className="sc-wrap">
          <span>© axiom</span>
          <span>vfsx 0.2.0 · Rust</span>
        </div>
      </footer>
    </section>
    </main>
  );
}
