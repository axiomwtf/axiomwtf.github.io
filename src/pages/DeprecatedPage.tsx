import { useRef, useState, type ReactNode } from "react";
import { css } from "../lib/css";
import { DotArc, DotLogo, DotStar, DotText } from "../components/Dots";
import { TOOLS } from "../lib/tools";
import { useAppLocation } from "../router/router";
import { planIntro } from "../site/intro";
import { useSitePage } from "../site/useSitePage";

const DEFAULT_TITLE = "Deprecated: tools no longer developed";
const DESCRIPTION = "A tool on Axiom has been deprecated.";

interface KnownTool {
  name: string;
  replacement: string;
  replacementUrl: string;
  body: string;
  extra: string;
}

const KNOWN_TOOLS: Readonly<Record<string, KnownTool>> = {
  jiggle: {
    name: "Jiggle",
    replacement: "poly",
    replacementUrl: "/poly",
    body: "Jiggle has been deprecated in favor of poly.",
    extra: "The Jiggle repo has been archived. The code and history stay public.",
  },
};

/** The tool named by ?tool=, trimmed and capped the way the original page capped it. */
function toolFromSearch(search: string): string {
  return (new URLSearchParams(search).get("tool") ?? "").trim().slice(0, 64);
}

function knownTool(key: string): KnownTool | null {
  const id = key.toLowerCase();
  return Object.prototype.hasOwnProperty.call(KNOWN_TOOLS, id) ? KNOWN_TOOLS[id] : null;
}

/** The message section. Its text depends on ?tool=, as the original inline script did. */
function DeprecatedMessage({ tool }: { tool: string }) {
  const entry = tool ? knownTool(tool) : null;
  const name = entry ? entry.name : tool;

  let title = "No tool named.";
  let body: ReactNode = (
    <>
      Add <code>?tool=name</code> to the link to see a message for that tool.
    </>
  );
  let extra: string | null = null;

  if (tool) {
    title = `${name} is deprecated.`;
    if (entry) {
      body = (
        <>
          {entry.body + " "}
          <a href={entry.replacementUrl}>{entry.replacement}</a>.
        </>
      );
      extra = entry.extra;
    } else {
      body = "This tool is no longer being developed. Check the axiom home page for the tools that are still active.";
    }
  }

  return (
    <section className="sec" id="message" data-sc-act="flow" aria-labelledby="msg-title">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="msg-title"><DotText text={title} /></h2>
        </div>
        <div className="prose">
          <p id="msg-body">{body}</p>
          <p id="msg-extra" hidden={extra === null}>
            {extra ?? ""}
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Markup from deprecated.html. The page title follows the tool named in the
 * query string, as the original script set document.title.
 */
export function DeprecatedPage() {
  const rootRef = useRef<HTMLElement>(null);
  const [plan] = useState(() => planIntro("sub"));
  const { search } = useAppLocation();
  const tool = toolFromSearch(search);
  const entry = tool ? knownTool(tool) : null;
  const title = tool ? `${entry ? entry.name : tool}: deprecated` : DEFAULT_TITLE;

  useSitePage({ kind: "doc", plan, title, description: DESCRIPTION, rootRef });

  return (
    <main ref={rootRef}>
    <section className="hero" data-sc-act="pin" data-sc-span="1.7" aria-label="Deprecated">
      <div className="sc-stage">
        <a className="hero__home" href="/" aria-label="Go to the axiom home page"><span>home</span></a>
        <div className="plane plane--grid" aria-hidden="true"></div>
        <div className="plane" data-sc-parallax="0.8" aria-hidden="true">
          <DotStar />
        </div>
        <div className="hero__title" data-sc-parallax="-0.4">
          <h1 style={css({ "--n": "11" })}><DotText text="deprecated." split /></h1>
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
          <p className="sc-lede">A tool was deprecated.</p>
        </div>
      </div>
    </section>
        <DeprecatedMessage tool={tool} />
    {/* Chip merge: same act as the homepage. */}
    <section className="peak" id="peak" data-sc-act="pin" data-sc-span="3.2" aria-label="This tool is no longer being developed.">
      <div className="sc-stage">
        <canvas className="paint" data-paint="blue" data-ox="0.6" data-oy="0.1" aria-hidden="true"></canvas>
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
            <b>Deprecated</b>
            <span>The repo is not deleted.</span>
          </div>
        </div>
        <h2 className="sc-copy sc-display sc-display--md peak__a" data-sc-cue="0.02 0.36 0.15 0.3"><DotText text="No longer developed." /></h2>
        <h2 className="sc-copy sc-display sc-display--lg peak__b" data-sc-cue="0.58 1 0.3 0"><DotText text="The code and history stay public." /></h2>
      </div>
    </section>
    <section className="close close--doc" id="contact" aria-labelledby="contact-h">
      <div className="sc-wrap">
        <h2 id="contact-h" data-sc-in=""><DotText text="Find us on GitHub." /></h2>
        <a className="cta" href="https://github.com/axiomwtf"><DotText text="github.com/axiomwtf" /></a>
      </div>
      <footer className="foot">
        <div className="sc-wrap">
          <span>© axiom</span>
          <span>Est. 2026</span>
        </div>
      </footer>
    </section>
    </main>
  );
}
