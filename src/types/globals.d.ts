/*
 * Types for the CDN-loaded scripts (Lenis) and the vendored scroll engine.
 * The real implementations load at runtime; the site works without either.
 */

export interface LenisInstance {
  options: {
    lerp: number;
    wheelMultiplier: number;
    prevent: () => boolean;
  };
  raf(time: number): void;
  scrollTo(target: number, options?: { immediate?: boolean; force?: boolean }): void;
  destroy(): void;
}

export interface ScrollCraftInstance {
  destroy(): void;
}

export interface ScrollCraftStatic {
  /** True when the visitor prefers reduced motion. */
  reduce: boolean;
  mount(root: HTMLElement): ScrollCraftInstance;
  instances: readonly ScrollCraftInstance[];
}

declare global {
  interface Window {
    Lenis?: new (options?: {
      lerp?: number;
      wheelMultiplier?: number;
      touchMultiplier?: number;
      smoothWheel?: boolean;
    }) => LenisInstance;
    ScrollCraft: ScrollCraftStatic;
    __sc?: ScrollCraftInstance;
  }
}

export {};
