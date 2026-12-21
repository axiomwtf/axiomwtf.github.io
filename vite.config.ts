import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import MarkdownIt from "markdown-it";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { tools } from "./src/lib/tools";

// Only local, versioned Markdown is compiled. Raw HTML is disabled.
function documents(): Plugin {
  const md = new MarkdownIt({ html: false, breaks: true });
  return {
    name: "axiom-documents",
    resolveId(id) {
      if (id === "virtual:specs") return "\0" + id;
    },
    load(id) {
      if (id !== "\0virtual:specs") return;
      const documents = tools.map((tool) => {
        const file = resolve("public", tool.file);
        this.addWatchFile(file);
        const source = readFileSync(file, "utf8");
        // The front matter ends with a rule, which would otherwise become a setext heading.
        const body = source
          .replace(/^# .+\r?\n/, "")
          .replace(/^---\s*$/m, "\n---\n");
        let section = 0;
        const html = md
          .render(body)
          .replace(/<h2>/g, () => '<h2 id="section-' + ++section + '">')
          .replace(/<table>/g, '<div class="scroll"><table>')
          .replace(/<\/table>/g, "</table></div>");
        return [
          tool.name,
          { html, version: source.match(/\*\*Version:\*\*\s*([\d.]+)/)?.[1] },
        ];
      });
      return "export default " + JSON.stringify(Object.fromEntries(documents));
    },
    // Supply real entry points for direct visits on GitHub Pages.
    writeBundle(options) {
      const root = options.dir!;
      const index = readFileSync(resolve(root, "index.html"), "utf8");
      for (const route of [
        "deprecated",
        "jiggle",
        ...tools.flatMap((t) => [t.name, t.name + "/spec"]),
      ]) {
        const dir = resolve(root, route);
        mkdirSync(dir, { recursive: true });
        const title = route.replace("/spec", " specification") + " — Axiom";
        const content = index.replaceAll(
          "Axiom — Independent software studio",
          title,
        );
        writeFileSync(resolve(dir, "index.html"), content);
        writeFileSync(dir + ".html", content);
      }
    },
  };
}
export default defineConfig({ plugins: [react(), documents()] });
