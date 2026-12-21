import { useLayoutEffect } from "react";
import { resolveRoute } from "../router/paths";
import { useAppLocation } from "../router/router";
import { Panorama, Controls } from "../components/Lookout";
import { HomePage } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { DeprecatedPage } from "../pages/DeprecatedPage";
import { ToolPage } from "../pages/ToolPage";

const homeDescription = document.querySelector<HTMLMetaElement>(
  'meta[name="description"]',
)!;
const intro = homeDescription.content;
export function App() {
  const location = useAppLocation();
  const route = resolveRoute(location.pathname);
  const home = route.kind === "home";
  useLayoutEffect(() => {
    document.title =
      route.kind === "tool"
        ? route.tool.name + (route.spec ? " specification" : "") + " — Axiom"
        : home
          ? "Axiom — Independent software studio"
          : route.kind === "deprecated"
            ? "Archive — Axiom"
            : "Page not found — Axiom";
    homeDescription.content =
      route.kind === "tool" ? route.tool.description : intro;
  }, [location.pathname]);
  useLayoutEffect(() => {
    const hash = location.hash;
    if (hash)
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <>
      <Panorama home={home} />
      <Controls home={home} />
      <main key={location.pathname}>
        {route.kind === "tool" ? (
          <ToolPage tool={route.tool} spec={route.spec} />
        ) : route.kind === "home" ? (
          <HomePage />
        ) : route.kind === "deprecated" ? (
          <DeprecatedPage search={location.search} />
        ) : (
          <NotFoundPage />
        )}
      </main>
      <footer>
        <span>© Axiom 2026</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
