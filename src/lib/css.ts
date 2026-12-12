import type { CSSProperties } from "react";

/**
 * Builds an inline style that may carry CSS custom properties. React's
 * CSSProperties type does not list custom properties, so the cast is confined
 * to this helper.
 */
export function css(vars: Record<string, string>): CSSProperties {
  return vars as CSSProperties;
}
