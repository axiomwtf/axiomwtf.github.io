/*
 * The single source of truth for the studio's tools.
 *
 * Everything that lists the tools — the homepage's tool bars and hero tags, the
 * static meta in index.html, the page descriptions — reads its entries and its
 * count from this one array. Adding a tool here updates every list and every
 * count; nothing counts entries anywhere else.
 */

export interface Tool {
  /** Clean route, e.g. "/vfsx". */
  href: string;
  /** Tool wordmark, lowercase. */
  name: string;
  /** The `data-sc-reveal-at` window of the home page's tool bar, "start peak". */
  revealAt: string;
}

export const TOOLS: readonly Tool[] = [
  { href: "/vfsx", name: "vfsx", revealAt: "0.04 0.22" },
  { href: "/poly", name: "poly", revealAt: "0.16 0.34" },
  { href: "/knit", name: "knit", revealAt: "0.28 0.46" },
  { href: "/honeybun", name: "honeybun", revealAt: "0.40 0.58" },
  { href: "/zappr", name: "zappr", revealAt: "0.52 0.70" },
  { href: "/axiom64", name: "axiom64", revealAt: "0.64 0.82" },
];

/** Spelled-out counts for the phrase; beyond the table, the number itself. */
const COUNT_WORDS: readonly string[] = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight",
  "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen",
  "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
];

/** "a, b and c" — the house style does not use a serial comma. */
export function joinAnd(items: readonly string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0]!;
  return items.slice(0, -1).join(", ") + " and " + items[items.length - 1]!;
}

/** "four tools: vfsx, poly, knit and honeybun" */
export function toolsPhrase(): string {
  const count = TOOLS.length;
  const word = count < COUNT_WORDS.length ? COUNT_WORDS[count]! : String(count);
  return `${word} tools: ${joinAnd(TOOLS.map((t) => t.name))}`;
}
