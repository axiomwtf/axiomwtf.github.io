import { tools } from "../lib/tools";
import { Sprite, Woods } from "../components/Lookout";
import { Arrow } from "../components/Art";
export function HomePage() {
  return (
    <>
      <section id="tools" className="wrap">
        <div className="row">
          <h2>Our tools</h2>
          <small>[ {String(tools.length).padStart(2, "0")} ]</small>
        </div>
        {tools.map((tool) => (
          <a key={tool.name} className="tool" href={"/" + tool.name}>
            <Sprite tool={tool} />
            <h3>{tool.name}</h3>
            <p>{tool.description}</p>
            <Arrow />
          </a>
        ))}
      </section>
      <section id="studio">
        <Woods />
        <div className="wrap">
          <h2>Small by design.</h2>
          <p>
            We’re Axiom, an independent studio building open-source developer
            tools. We keep dependencies light and ship a single file whenever we
            can.
          </p>
          <a href="https://github.com/axiomwtf">
            Find us on GitHub <Arrow />
          </a>
        </div>
      </section>
    </>
  );
}
