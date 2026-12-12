import { useRef, useState } from "react";
import { css } from "../lib/css";
import { DotArc, DotLogo, DotStar, DotText } from "../components/Dots";
import { TOOLS } from "../lib/tools";
import { planIntro } from "../site/intro";
import { useSitePage } from "../site/useSitePage";

const TITLE = "axiom64: a key schedule with public cryptanalysis";
const DESCRIPTION = "axiom64 is a 64-bit authentication scheme proved by 64-party MPC-in-the-head and attacked in the open: five escalating cryptanalytic tiers ship with the code.";

/**
 * Markup follows the same shape as the honeybun page: a pinned hero, an
 * overview, the signature fold, a rail of principles, the tier table, and the
 * close. The signature fold here is the attacker: the guesser is not a test
 * harness hidden in CI, it ships as a binary target in the same package.
 */
export function Axiom64Page() {
  const rootRef = useRef<HTMLElement>(null);
  const [plan] = useState(() => planIntro("sub"));
  useSitePage({ kind: "doc", plan, title: TITLE, description: DESCRIPTION, rootRef });

  return (
    <main ref={rootRef}>
    <section className="hero" data-sc-act="pin" data-sc-span="1.7" aria-label="axiom64">
      <div className="sc-stage">
        <a className="hero__home" href="/" aria-label="Go to the axiom home page"><span>home</span></a>
        <div className="plane plane--grid" aria-hidden="true"></div>
        <div className="plane" data-sc-parallax="0.8" aria-hidden="true">
          <DotStar />
        </div>
        <div className="hero__title" data-sc-parallax="-0.4">
          <h1 style={css({ "--n": "8" })}><DotText text="axiom64." split /></h1>
          <div className="hero__row" aria-hidden="true">
            {TOOLS.map((tool) => <span className="tag" key={tool.href}>{tool.name}</span>)}
            {' '}
            <span className="rule"></span>
            {' '}
            <span className="tag tag--ghost">no curves</span>
            <span className="tag tag--ghost">no trusted setup</span>
          </div>
        </div>
        <div className="plane" data-sc-parallax="-1.6" aria-hidden="true">
          <DotArc />
        </div>
        <div className="sc-copy sc-copy--lead hero__copy" data-sc-cue="0 0.7 0 0.45">
          <p className="sc-lede">A 64-bit key, a memory-hard funnel, and an attacker in the same repo.</p>
        </div>
      </div>
    </section>
    <section className="sec" id="overview" data-sc-act="flow" aria-labelledby="overview-h">
      <div className="sc-wrap">
        <div className="head">
          <h2 id="overview-h"><DotText text="Security you can price." /></h2>
        </div>
        <div className="prose">
          <p>axiom64 is an authentication scheme built from a 64-bit private key, a four-stage derivation funnel, two-layer commitments, and 64-party MPC-in-the-head proofs. No signatures, no elliptic curves, no trusted setup.</p>
          <p>The claim is protocol-structural, not key-length-based: <em>no artifact produced or stored by axiom64 is ever cheaply offline-verifiable.</em> Every offline test of a key guess costs one full memory-hard KDF evaluation — gigabyte-scale memory, on the order of 100&nbsp;ms per guess. The keyspace is 2<sup>64</sup>; the funnel is what stands between a leaked commitment and a successful grind.</p>
          <p>The derivation runs through a blake3-based ARX core with a 32&nbsp;K-word scratchpad of dependent reads, a k=32 fuzzy sketch for low-entropy enrollment, and a 1&nbsp;GiB Argon2id ratchet for the stored commitment. The zero-knowledge proof circuit is blake3 itself — ARX-only, circuit-friendly — with the memory-hard KDF deliberately left outside it.</p>
        </div>
        <div style={css({ "marginTop": "40px", "display": "flex", "gap": "16px", "flexWrap": "wrap" })}>
          <a className="cta" href="/axiom64spec.md" target="_blank" rel="noopener"><DotText text="Read the spec!" /></a>
          <a className="cta" href="https://github.com/axiomwtf/axiom64" target="_blank" rel="noopener"><DotText text="github.com/axiomwtf/axiom64" /></a>
        </div>
      </div>
    </section>
    <section className="peak peak--scatter" id="peak" data-sc-act="pin" data-sc-span="3.2" aria-label="the guesser attacks the scheme from inside the same package.">
      <div className="sc-stage">
        <canvas className="paint" data-paint="blue" data-ox="0.5" data-oy="0.1" aria-hidden="true"></canvas>
        <div className="pile" aria-hidden="true">
          <div className="pulse"></div>
          <div className="scan"></div>
          <span className="chip" style={css({ "--dx": "-14", "--dy": "14", "--r": "13", "--o": "1.0", "--z": "1.1" })}>tier 1 · argon2id grind</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "15", "--r": "-13", "--o": "0.29", "--z": "-1.3" })}>tier 2 · hill-climb</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-20", "--dy": "4", "--r": "-9", "--o": "0.39", "--z": "1.5" })}>tier 3 · SAT + linear</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-11", "--dy": "-26", "--r": "-8", "--o": "0.93", "--z": "-1.3" })}>tier 4 · rho cycles</span>
          {' '}
          <span className="chip" style={css({ "--dx": "30", "--dy": "4", "--r": "6", "--o": "0.57", "--z": "-0.9" })}>tier 5 · side channels</span>
          {' '}
          <span className="chip" style={css({ "--dx": "19", "--dy": "2", "--r": "6", "--o": "0.31", "--z": "-1.5" })}>sanity · 16-bit inversion</span>
          {' '}
          <span className="chip" style={css({ "--dx": "45", "--dy": "11", "--r": "-8", "--o": "0.71", "--z": "-1.5" })}>64 shares</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-29", "--dy": "5", "--r": "-15", "--o": "0.56", "--z": "-0.1" })}>KKW MPC-in-the-head</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-33", "--dy": "-24", "--r": "15", "--o": "0.38", "--z": "-0.3" })}>50,389-byte proofs</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-47", "--dy": "-2", "--r": "14", "--o": "0.3", "--z": "1.2" })}>k=32 fuzzy sketch</span>
          {' '}
          <span className="chip" style={css({ "--dx": "12", "--dy": "34", "--r": "14", "--o": "0.64", "--z": "-1.2" })}>1 GiB ratchet</span>
          {' '}
          <span className="chip" style={css({ "--dx": "-34", "--dy": "35", "--r": "9", "--o": "0.01", "--z": "0.4" })}>guesser</span>
          <div className="onefile">
            <b>§9</b>
            <span>Five gates. All-or-nothing.</span>
          </div>
        </div>
        <h2 className="sc-copy sc-display sc-display--md peak__a" data-sc-cue="0.02 0.36 0.15 0.3"><DotText text="A harness that has never won certifies nothing." /></h2>
        <h2 className="sc-copy sc-display sc-display--lg peak__b" data-sc-cue="0.58 1 0.3 0"><DotText text="The attacker ships with the code." /></h2>
      </div>
    </section>
    <section className="approach approach--doc" id="approach" data-autorun="" data-sc-act="pan" data-sc-span="2.2" aria-labelledby="proofs-h">
      <div className="sc-stage">
        <canvas className="paint" data-paint="dark" data-ox="0.5" data-oy="0.06" aria-hidden="true"></canvas>
        <div className="sc-wrap approach__head">
          <h2 id="proofs-h" className="sc-display sc-display--xl"><DotText text="Proved in the head." /></h2>
        </div>
        <div className="rail" data-sc-pan="0.05">
          <article className="principle">
            <h3><DotText text="64 XOR shares" /></h3>
            <p>63 uniform random values plus one completing share; any 63 reveal nothing. The parties evaluate the blake3 circuit in simulation.</p>
          </article>
          <article className="principle">
            <h3><DotText text="KKW preprocessing" /></h3>
            <p>The original MPC-in-the-head construction, without signatures, curves or trusted setup — 50,389 bytes per proof.</p>
          </article>
          <article className="principle">
            <h3><DotText text="The KDF stays outside" /></h3>
            <p>The proof's statement is knowledge of the key behind the fast binding; the server links it to the memory-hard commitment with one Argon2id evaluation.</p>
          </article>
          <article className="principle">
            <h3><DotText text="Post-quantum posture" /></h3>
            <p>The symmetric core faces no known quantum speedup beyond Grover, and the proof system is information-theoretic in the head.</p>
          </article>
        </div>
      </div>
    </section>
    <section className="sec" data-sc-act="flow">
      <div className="sc-wrap">
        <div className="head">
          <h2><DotText text="The five gates." /></h2>
        </div>
        <dl className="rows">
          <div>
            <dt>tier 1</dt>
            <dd>parallel Argon2id preimage grind over a leaked commitment, all cores, memory bandwidth saturated, GPU-class hardware if available</dd>
          </div>
          <div>
            <dt>tier 2</dt>
            <dd>differential hill-climbing / genetic search against the fast binding — best of 10<sup>9</sup> evaluations indistinguishable from random</dd>
          </div>
          <div>
            <dt>tier 3</dt>
            <dd>SAT/SMT plus linear approximation of the proof circuit — the 32-bit scaled version survives 24 h unsolved, max linear correlation ≤ 2<sup>-6</sup></dd>
          </div>
          <div>
            <dt>tier 4</dt>
            <dd>birthday / Pollard's rho cycle finding on the funnel — no cycle below the 2<sup>32</sup> bound in 10<sup>9</sup> draws</dd>
          </div>
          <div>
            <dt>tier 5</dt>
            <dd>cache, timing and branch extraction against the real implementation — TVLA-clean over 10<sup>6</sup> traces</dd>
          </div>
          <div>
            <dt>sanity</dt>
            <dd>the 16-bit scaled version must <em>fall</em> in under 60 seconds — the harness proves it can win before it claims it cannot lose</dd>
          </div>
        </dl>
        <p className="note">One package: the library and its own adversarial <code>guesser</code> binary, no dependency restrictions on the attacker. 0.1.0 ships when every gate passes on the named hardware.</p>
      </div>
    </section>
    <section className="close close--doc" id="contact" aria-labelledby="contact-h">
      <div className="sc-wrap">
        <h2 id="contact-h" data-sc-in=""><DotText text="Find it on GitHub." /></h2>
        <a className="cta" href="https://github.com/axiomwtf/axiom64"><DotText text="github.com/axiomwtf/axiom64" /></a>
      </div>
      <footer className="foot">
        <div className="sc-wrap">
          <span>© axiom</span>
          <span>axiom64 0.1.0 · Rust</span>
        </div>
      </footer>
    </section>
    </main>
  );
}
