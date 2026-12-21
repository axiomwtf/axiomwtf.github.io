import { memo, useLayoutEffect, useRef, useState } from "react";
import specs from "virtual:specs";
import { tools, type Tool } from "../lib/tools";
import { Arrow } from "../components/Art";
import { Sprite, Woods } from "../components/Lookout";
import { PolyPage } from "./PolyPage";
import { HoneybunPage } from "./HoneybunPage";
import { ZapprPage } from "./ZapprPage";
import { VfsxPage } from "./VfsxPage";

const guides = {
  vfsx: VfsxPage,
  poly: PolyPage,
  zappr: ZapprPage,
  honeybun: HoneybunPage,
};

const Specification = memo(function Specification({ html }: { html: string }) {
  return <div className="spec" dangerouslySetInnerHTML={{ __html: html }} />;
});
export function ToolPage({ tool, spec }: { tool: Tool; spec: boolean }) {
  const Guide = guides[tool.name];
  const root = "/" + tool.name;
  const doc = specs[tool.name];
  const next = tools[(tools.indexOf(tool) + 1) % tools.length];
  const article = useRef<HTMLElement>(null);
  const [links, setLinks] = useState<{ id: string; text: string }[]>([]);
  const [active, setActive] = useState("");
  useLayoutEffect(() => {
    const headings = Array.from(article.current!.querySelectorAll("h2"));
    const entries = headings.map((heading, i) => {
      const text = heading.textContent || "";
      const section = heading.closest("section");
      if (!section?.id && !heading.id) heading.id = "section-" + (i + 1);
      return { text, id: section?.id || heading.id };
    });
    setLinks(entries);
    function track() {
      const current = headings.filter(
        (el) => el.getBoundingClientRect().top < innerHeight * 0.32,
      ).length;
      setActive(entries[Math.max(0, current - 1)]?.id);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, [tool, spec]);
  useLayoutEffect(() => {
    const item = document.querySelector<HTMLElement>("aside a[aria-current]");
    const list = item?.parentElement;
    if (!item || !list) return;
    const bounds = list.getBoundingClientRect(),
      current = item.getBoundingClientRect();
    if (current.bottom > bounds.bottom)
      list.scrollTop += current.bottom - bounds.bottom;
    if (current.top < bounds.top) list.scrollTop -= bounds.top - current.top;
  }, [active]);
  const items = links.map(({ id, text }) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={id === active ? "location" : undefined}
    >
      {text}
    </a>
  ));
  return (
    <>
      <div className="wrap docs">
        <header className="doc-title">
          <Sprite tool={tool} />
          <div>
            <small>
              {spec ? "Specification" : "Guide"} · v{doc.version}
            </small>
            <h1 tabIndex={-1}>
              {tool.name}
              {spec ? " specification" : ""}
            </h1>
            <p>{tool.description}</p>
          </div>
        </header>
        <div className="tabs">
          <a href={root} aria-current={!spec ? "page" : undefined}>
            Guide
          </a>
          <a href={root + "/spec"} aria-current={spec ? "page" : undefined}>
            Specification
          </a>
          <a className="repo" href={"https://github.com/axiomwtf" + root}>
            GitHub <Arrow />
          </a>
        </div>
        <div className="reading">
          <aside>
            <nav aria-label="On this page">
              <small>On this page</small>
              {items}
            </nav>
            {spec ? (
              <a
                className="download"
                download={tool.file}
                href={"/" + tool.file}
              >
                Download .md ↓
              </a>
            ) : (
              <a className="download" href={root + "/spec"}>
                Read the spec →
              </a>
            )}
          </aside>
          <details className="mobile-index">
            <summary>On this page</summary>
            <nav
              onClick={(e) =>
                (e.currentTarget.closest("details")!.open = false)
              }
            >
              {items}
            </nav>
          </details>
          <article className="content" ref={article}>
            {spec ? <Specification html={doc.html} /> : <Guide />}
            <div className="end-link">
              {spec ? (
                <a download={tool.file} href={"/" + tool.file}>
                  Download Markdown ↓
                </a>
              ) : (
                <a href={root + "/spec"}>Read the full specification →</a>
              )}
            </div>
          </article>
        </div>
      </div>
      <section id="studio" className="more">
        <Woods />
        <div className="wrap" id="contact">
          <small>Next tool</small>
          <h2>{next.name}</h2>
          <a href={"/" + next.name}>Explore {next.name} →</a>
        </div>
      </section>
    </>
  );
}
