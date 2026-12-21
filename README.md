# Axiom

Run `bun install --frozen-lockfile`, then `bun run dev`. Run `bunx tsc --noEmit` to type-check and `bun run build` to generate the GitHub Pages site in `dist/`. The existing Pages workflow deploys from main.

Each tool in `src/lib/tools.ts` has a guide at `/<name>` and a specification at `/<name>/spec`. Edit the original Markdown in `public/`. Vite compiles the reader pages from those files and keeps the original downloads intact.

The soundscape attempts autoplay on load. Browsers that block Web Audio show a play control until the first interaction. The same audio context stays mounted across routes.

## Browser tests

After building, start `bun run preview -- --port 3000 --strictPort`. In another shell with Python Playwright and Chromium installed, run `python tests/smoke.py`. Set `TEST_URL` to test another base URL. The checks cover audio output after a blocked start, mute, theme switching, the four guides, specification links, and downloaded file contents at two viewport sizes.
