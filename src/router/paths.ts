import { tools } from "../lib/tools";

export function canonicalPath(path: string) {
  return (
    path
      .replace(/\/+$/, "")
      .replace(/\/index\.html$/, "")
      .replace(/\.html$/, "") || "/"
  );
}

export function resolveRoute(path: string) {
  const name = canonicalPath(path);
  const tool = tools.find(
    (t) => name === "/" + t.name || name === "/" + t.name + "/spec",
  );
  if (tool)
    return { kind: "tool", tool, spec: name.endsWith("/spec") } as const;
  if (name === "/") return { kind: "home" } as const;
  if (name === "/deprecated" || name === "/jiggle")
    return { kind: "deprecated" } as const;
  return { kind: "missing" } as const;
}
