import { useRef, useState } from "react";
import { css } from "../lib/css";
import { DotArc, DotLogo, DotStar, DotText } from "../components/Dots";
import { TOOLS } from "../lib/tools";
import { planIntro } from "../site/intro";
import { useSitePage } from "../site/useSitePage";

const TITLE = "knit: version control, one file";
const DESCRIPTION = "knit is a version control system written in Rust. The whole repository is a single .knit file, and every knot is signed.";

/**
 * Markup from knit.html. The layout is unchanged; the behaviour that used to be
 * in <script> tags now lives in src/site/initSite.ts and is started by
 * useSitePage.
 */
export function KnitPage() {
  const rootRef = useRef<HTMLElement>(null);
  const [plan] = useState(() => planIntro("sub"));
  useSitePage({ kind: "doc", plan, title: TITLE, description: DESCRIPTION, rootRef });

  return (
    <main ref={rootRef}>
    <section className="hero" data-sc-act="pin" data-sc-span="1.7" aria-label="knit">
      <div className="sc-stage">
        <a className="hero__home" href="/" aria-label="Go to the axiom home page"><span>home</span></a>
        <div className="plane plane--grid" aria-hidden="true"></div>
        <div className="plane" data-sc-parallax="0.8" aria-hidden="true">
          <DotStar />
        </div>
        <div className="hero__title" data-sc-parallax="-0.4">
          <h1 style={css({ "--n": "5" })}><DotText text="knit." split /></h1>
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
          <p className="sc-lede">Version control in one signed file.</p>
        </div>
      </div>
    </section>
    <section className="sec" id="overview" data-sc-act="flow" aria-labelledby="overview-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="overview-h"><DotText text="One file." /></h2>
        </div>
        <div className="prose">
          <p>knit is a version control system and a from-scratch alternative to Git, written in Rust. The whole repository lives in one append-only <code>.knit</code> file.</p>
          <p>There is no staging area. <code>knit tie</code> snapshots the working tree as it stands.</p>
          <p>The vocabulary is yarn: commits are knots, branches are strands, merges are joins, conflicts are snags, clones are pickups.</p>
        </div>
        <div style={css({ "marginTop": "40px" })}>
          <a className="cta" href="/knitspec.md" target="_blank" rel="noopener"><DotText text="Read the spec!" /></a>
        </div>
      </div>
    </section>
    {/* Chip merge: same act as the homepage. */}
    <section className="peak peak--scatter" id="peak" data-sc-act="pin" data-sc-span="3.2" aria-label="Scattered files and a .git folder fold into one .knit file.">
      <div className="sc-stage">
        <canvas className="paint" data-paint="blue" data-ox="0.5" data-oy="0.1" aria-hidden="true"></canvas>
        <div className="pile" aria-hidden="true">
          <div className="pulse"></div>
          <div className="scan"></div>
          <span className="chip" style={css({ "--dx": "-14", "--dy": "14", "--r": "13", "--o": "1.0", "--z": "1.1" })}>main.rs</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "15", "--r": "-13", "--o": "0.29", "--z": "-1.3" })}>lib.rs</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-20", "--dy": "4", "--r": "-9", "--o": "0.39", "--z": "1.5" })}>README.md</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-11", "--dy": "-26", "--r": "-8", "--o": "0.93", "--z": "-1.3" })}>LICENSE</span>
          {' '}
          <span className="chip" style={css({ "--dx": "30", "--dy": "4", "--r": "6", "--o": "0.57", "--z": "-0.9" })}>notes.txt</span>
          {' '}
          <span className="chip" style={css({ "--dx": "19", "--dy": "2", "--r": "6", "--o": "0.31", "--z": "-1.5" })}>todo.md</span>
          {' '}
          <span className="chip" style={css({ "--dx": "45", "--dy": "11", "--r": "-8", "--o": "0.71", "--z": "-1.5" })}>build.sh</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-29", "--dy": "5", "--r": "-15", "--o": "0.56", "--z": "-0.1" })}>data.csv</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-33", "--dy": "-24", "--r": "15", "--o": "0.38", "--z": "-0.3" })}>logo.png</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "-2", "--r": "14", "--o": "0.3", "--z": "1.2" })}>config.toml</span>
          {' '}
          <span className="chip" style={css({ "--dx": "12", "--dy": "34", "--r": "14", "--o": "0.64", "--z": "-1.2" })}>test.rs</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-34", "--dy": "35", "--r": "9", "--o": "0.01", "--z": "0.4" })}>Cargo.lock</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-2", "--dy": "4", "--r": "-6", "--o": "0.09", "--z": "0.3" })}>draft.docx</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-3", "--dy": "-37", "--r": "10", "--o": "0.62", "--z": "-1.1" })}>.DS_Store</span>
          {' '}
          <span className="chip" style={css({ "--dx": "47", "--dy": "-31", "--r": "-11", "--o": "0.18", "--z": "-1.0" })}>schema.sql</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-3", "--dy": "-23", "--r": "-7", "--o": "0.74", "--z": "1.4" })}>utils.rs</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-33", "--dy": "-32", "--r": "14", "--o": "0.08", "--z": "-1.4" })}>CHANGELOG</span>
          {' '}
          <span className="chip" style={css({ "--dx": "40", "--dy": "-26", "--r": "8", "--o": "0.74", "--z": "-0.3" })}>backup.zip</span>
          {' '}
          <span className="chip" style={css({ "--dx": "0", "--dy": "37", "--r": "13", "--o": "0.18", "--z": "0.7" })}>script.py</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "-24", "--r": "-12", "--o": "0.56", "--z": "1.1" })}>.env</span>
          {' '}
          <span className="chip" style={css({ "--dx": "33", "--dy": "23", "--r": "8", "--o": "0.92", "--z": "-0.9" })}>index.html</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-21", "--dy": "-13", "--r": "11", "--o": "0.45", "--z": "-1.3" })}>style.css</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "-34", "--r": "13", "--o": "0.57", "--z": "-1.1" })}>a.out</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-1", "--dy": "24", "--r": "10", "--o": "0.66", "--z": "0.6" })}>tmp.log</span>
          {' '}
          <span className="chip chip--git" style={css({ "--dx": "10", "--dy": "-12", "--r": "-4", "--o": ".9", "--z": "1.2" })}>.git/</span>
          <div className="onefile">
            <b>project.knit</b>
            <span>Append-only and signed.</span>
          </div>
        </div>
        <h2 className="sc-copy sc-display sc-display--md peak__a" data-sc-cue="0.02 0.36 0.15 0.3"><DotText text="All in one place." /></h2>
        <h2 className="sc-copy sc-display sc-display--lg peak__b" data-sc-cue="0.58 1 0.3 0"><DotText text="The whole repo is one .knit file." /></h2>
      </div>
    </section>
    <section className="approach approach--doc" id="approach" data-autorun="" data-sc-act="pan" data-sc-span="2.2" aria-labelledby="yarnball-h">
      <div className="sc-stage">
        <canvas className="paint" data-paint="dark" data-ox="0.5" data-oy="0.06" aria-hidden="true"></canvas>
        <div className="sc-wrap approach__head">
          <h2 id="yarnball-h" className="sc-display sc-display--xl"><DotText text="Append-only." /></h2>
        </div>
        <div className="rail" data-sc-pan="0.05">
          <article className="principle">
            <h3><DotText text="One file" /></h3>
            <p>Objects, strands, marks, stashes, hubs and the stat cache all live in one <code>.knit</code> file. No sidecars.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Content-addressed" /></h3>
            <p>Blobs, trees and knots are addressed by blake3 over canonical encodings.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Crash-safe" /></h3>
            <p>Every frame is CRC-protected, a torn tail is ignored, and <code>flock</code> on the file itself is the only lock.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Git-compatible" /></h3>
            <p>Trees, blobs and modes map onto Git's object model, so import is a translation, not a redesign.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="sec" data-sc-act="flow">
      <div className="sc-wrap">
        <pre>{"knit cast-on [dir]                           # create a yarnball\nknit tie -knot \"title\" -yarn \"description\"   # snapshot the working tree\nknit count                                   # what changed since the last knot\nknit rows                                    # the knots on this strand"}</pre>
        <p className="note">Ignore rules live in <code>.noyarn</code> files, in gitignore syntax.</p>
      </div>
    </section>
    <section className="sec" id="knots" data-sc-act="flow" aria-labelledby="knots-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="knots-h"><DotText text="Signed knots." /></h2>
        </div>
        <div className="prose" style={css({ "marginBottom": "32px" })}>
          <p>Every knot is signed with Ed25519 over its canonical encoding. The pubkey is published as a <code>KEY</code> record the first time it signs, and <code>knit pick</code> verifies against the yarnball's known keys.</p>
        </div>
        <dl className="rows">
          <div>
            <dt>Cast on</dt>
            <dd><code>knit cast-on [dir]</code> creates the yarnball</dd>
          </div>
          <div>
            <dt>Tie</dt>
            <dd><code>knit tie -knot "title" -yarn "body"</code> snapshots the tree; <code>knot</code> and <code>save</code> are aliases</dd>
          </div>
          <div>
            <dt>Join</dt>
            <dd><code>knit join {'<'}strand{'>'}</code> merges; conflicts become snags you resolve and tie</dd>
          </div>
          <div>
            <dt>Pick</dt>
            <dd><code>knit pick {'<'}knot{'>'}</code> shows the message, diff and signature status</dd>
          </div>
          <div>
            <dt>Loom</dt>
            <dd><code>knit loom {'<'}strand{'>'} {'<'}dir{'>'}</code> checks out a strand into a separate, read-only directory</dd>
          </div>
          <div>
            <dt>Block</dt>
            <dd><code>knit block</code> compacts the yarnball, keeping only reachable objects</dd>
          </div>
        </dl>
      </div>
    </section>
    <section className="sec" id="remotes" data-sc-act="flow" aria-labelledby="remotes-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="remotes-h"><DotText text="Reads Git." /></h2>
        </div>
        <div className="prose" style={css({ "marginBottom": "32px" })}>
          <p><code>knit pickup</code> reads Git repositories directly, loose objects and packfiles with delta chains included, and preserves modes, symlinks and commit IDs. Annotated tags become marks.</p>
          <p>Hubs sync yarnballs over ssh through the <code>knits</code> stdio daemon, or to GitHub through <code>gh api</code>. Blobs, trees and commits travel as JSON. No git binary anywhere.</p>
        </div>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Command</th>
                <th>What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>knit pickup {'<'}path{'>'}</code>
                </td>
                <td>Import a git repo (worktree, .git dir, or bare)</td>
              </tr>
              <tr>
                <td>
                  <code>knit hub add github.com/o/r</code>
                </td>
                <td>Register a remote; urls also accept file paths and user@host</td>
              </tr>
              <tr>
                <td>
                  <code>knit send {'<'}hub{'>'}</code>
                </td>
                <td>Push the yarnball (and, on GitHub, the source tree)</td>
              </tr>
              <tr>
                <td>
                  <code>knit gather {'<'}hub{'>'}</code>
                </td>
                <td>Pull new objects, keys, marks and strands</td>
              </tr>
              <tr>
                <td>
                  <code>knit haul {'<'}hub{'>'}</code>
                </td>
                <td>Gather, then join the remote head strand</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <section className="sec" id="cli" data-sc-act="flow" aria-labelledby="cli-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="cli-h"><DotText text="Vocabulary." /></h2>
        </div>
        <pre>{"knit cast-on · tie · count · rows · shear · pick\nknit strand · switch · join · frog · lift\nknit mark · stash · sweep · track · loom · block\nknit hub · pickup · send · gather · haul · key"}</pre>
        <p className="note">Commits are knots, branches are strands, merges are joins, conflicts are snags, worktrees are looms, compaction is blocking.</p>
      </div>
    </section>
    <section className="close close--doc" id="contact" aria-labelledby="contact-h">
      <div className="sc-wrap">
        <h2 id="contact-h" data-sc-in=""><DotText text="Find us on GitHub." /></h2>
        <a className="cta" href="https://github.com/axiomwtf/knit"><DotText text="github.com/axiomwtf/knit" /></a>
      </div>
      <footer className="foot">
        <div className="sc-wrap">
          <span>© axiom</span>
          <span>knit 0.1.0 · Rust</span>
        </div>
      </footer>
    </section>
    </main>
  );
}
