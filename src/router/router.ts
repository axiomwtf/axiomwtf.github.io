import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { canonicalPath, resolveRoute } from "./paths";

// A downloaded single-file build keeps its route inside the fragment.
const local = location.protocol === "file:" || location.protocol === "about:";
const base = local ? "https://offline.invalid" : location.origin;
function read() {
  const url = new URL(
    local
      ? location.hash.startsWith("#/")
        ? location.hash.slice(1)
        : "/" + location.hash
      : location.href,
    base,
  );
  url.pathname = canonicalPath(url.pathname);
  if (url.pathname === "/jiggle") {
    url.pathname = "/deprecated";
    url.search = "?tool=jiggle";
  }
  return url;
}
let current = read();
const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
export function useAppLocation() {
  return useSyncExternalStore(subscribe, () => current);
}
function address(url: URL) {
  return (local ? "#" : "") + url.pathname + url.search + url.hash;
}
function publish(url: URL, restore?: number) {
  const same = current.pathname === url.pathname;
  current = url;
  flushSync(() => listeners.forEach((fn) => fn()));
  const target = document.getElementById(url.hash.slice(1));
  if (restore !== undefined)
    window.scrollTo({ top: restore, behavior: "instant" });
  else if (target)
    target.scrollIntoView({
      behavior:
        same && !matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "smooth"
          : "instant",
    });
  else window.scrollTo({ top: 0, behavior: "instant" });
  if (!same)
    document.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
}

export function installRouter() {
  history.scrollRestoration = "manual";
  history.replaceState(null, "", address(current));
  window.addEventListener("popstate", (event) =>
    publish(read(), event.state?.y),
  );
  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const a = (event.target as Element)?.closest("a");
    if (!a || a.hasAttribute("download") || a.target) return;
    const href = a.getAttribute("href");
    if (!href) return;
    const dest = new URL(href, current);
    if (
      dest.origin !== base ||
      (resolveRoute(dest.pathname).kind === "missing" && !href.startsWith("#"))
    )
      return;
    if (dest.pathname === "/jiggle") {
      dest.pathname = "/deprecated";
      dest.search = "?tool=jiggle";
    }
    event.preventDefault();
    if (dest.href !== current.href) {
      history.replaceState({ y: scrollY }, "", address(current));
      history.pushState(null, "", address(dest));
    }
    publish(dest);
  });
}
