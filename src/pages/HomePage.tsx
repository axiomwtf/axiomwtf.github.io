import { useRef, useState } from "react";
import { css } from "../lib/css";
import { DotArc, DotLogo, DotStar, DotText } from "../components/Dots";
import { TOOLS, toolsPhrase } from "../lib/tools";
import { planIntro } from "../site/intro";
import { useSitePage } from "../site/useSitePage";

// The tool count and the names both come from the tools array in src/lib/tools.ts.
const TITLE = "Axiom: small software tools";
const DESCRIPTION = `Axiom is a small independent software studio. Right now that means ${toolsPhrase()}.`;

/**
 * Markup from index.html. The loading overlay plays only when the visitor's
 * first page load is the homepage (see src/site/intro.ts).
 */
export function HomePage() {
  const rootRef = useRef<HTMLElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const [plan] = useState(() => planIntro("home"));
  useSitePage({ kind: "home", plan, title: TITLE, description: DESCRIPTION, rootRef, loaderRef });

  return (
    <>
      {plan === "loader" && <div className="intro" aria-hidden="true" ref={loaderRef} />}
      <main ref={rootRef}>
    {/* Act 1: Recognition. Pinned hero, three planes that move at different rates. */}
    <section className="hero" data-sc-act="pin" data-sc-span="1.7" aria-label="Axiom">
      <div className="sc-stage">
        <div className="plane plane--grid" aria-hidden="true"></div>
        <div className="plane" data-sc-parallax="0.8" aria-hidden="true">
          <DotStar />
        </div>
        <div className="hero__title" data-sc-parallax="-0.4">
          <h1 aria-label="axiom"><DotLogo /></h1>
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
          <p className="sc-lede">A small software studio.</p>
        </div>
      </div>
    </section>
    {/* Act 2: Tension, then the peak. Loose files fold into one. Signature move. */}
    <section className="peak" id="peak" data-sc-act="pin" data-sc-span="3.2" aria-label="No sidecars">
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
        <h2 className="sc-copy sc-display sc-display--md peak__a" data-sc-cue="0.02 0.36 0.15 0.3"><DotText text="No sidecars." /></h2>
        <h2 className="sc-copy sc-display sc-display--lg peak__b" data-sc-cue="0.58 1 0.3 0"><DotText text="If it can ship as one file, it does." /></h2>
      </div>
    </section>
    {/* Act 3: Substance. A horizontal rail of the seven house rules (the last one is the licence). */}
    <section className="approach" id="approach" data-autorun="" data-sc-act="pan" data-sc-span="2.4" aria-labelledby="approach-h">
      <div className="sc-stage">
        <canvas className="paint" data-paint="dark" data-ox="0.24" data-oy="0.10" aria-hidden="true"></canvas>
        <div className="sc-wrap approach__head">
          <h2 id="approach-h" className="sc-display sc-display--xl"><DotText text="How we work." /></h2>
        </div>
        <div className="rail" data-sc-pan="0.05">
          <article className="principle">
            <h3><DotText text="Take the obvious route" /></h3>
            <p>If there's a boring way to do something, that's the way we do it.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Fewer parts" /></h3>
            <p>Every extra piece is something that can break later, so we keep cutting until only what's needed is left.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Mind the small stuff" /></h3>
            <p>Little details decide whether a tool feels right, so we spend time on them.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Our own way" /></h3>
            <p>We're independent and opinionated. Nobody signs off on our work but us.</p>
          </article>
          <article className="principle">
            <h3><DotText text="No sidecars" /></h3>
            <p>Companion files and helper processes count as bugs to us. If something can ship as one file, it ships as one file.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Easy to maintain" /></h3>
            <p>We'd rather write code that's still easy to fix years from now than code that's fashionable today.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Apache-2.0" /></h3>
            <p>Always. No matter what.</p>
          </article>
        </div>
      </div>
    </section>
    {/* Act 4: Range. Three bars wipe open, one after another. */}
    <section className="tools" id="work" data-sc-act="pin" data-sc-span="1.4" aria-labelledby="work-h">
      <div className="sc-stage">
        <div className="sc-wrap">
          <h2 id="work-h" className="sc-display sc-display--lg"><DotText text="Our tools." /></h2>
        </div>
        <div className="sc-wrap tools__list" style={css({ "gridTemplateRows": `repeat(${TOOLS.length}, minmax(0, 1fr))` })}>
          {TOOLS.map((tool) => (
            <a className="tool" href={tool.href} key={tool.href}><div className="tool__bar" data-sc-reveal="left" data-sc-reveal-at={tool.revealAt}><h3 className={tool.name.length >= 8 ? "tool__name tool__name--slim" : "tool__name"}><DotText text={tool.name} /></h3></div></a>
          ))}
        </div>
      </div>
    </section>
    {/* Act 5: Commitment. The page resolves on one link and the wordmark. */}
    <section className="close" id="contact" aria-labelledby="contact-h">
      <div className="sc-wrap">
        <h2 id="contact-h"><DotText text="Find us on GitHub." /></h2>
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
    </>
  );
}
