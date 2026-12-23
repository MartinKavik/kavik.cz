# kavik.cz

Personal one-page site of Martin Kavík, built with [Astro](https://astro.build).

## Commands

- `npm install` — install dependencies
- `npm run dev` — start the local dev server on `http://localhost:4321`
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build locally

If the build cannot find `sharp`, a system-wide libvips made its install fail. Use `SHARP_IGNORE_GLOBAL_LIBVIPS=1 npm ci`.

## Boon example

The Boon section shows the code from `src/boon/RUN.bn`. Check it with the `boon` tool of the Boon repository:

```bash
boon check src/boon/RUN.bn
boon run src/boon/RUN.bn --scenario src/boon/SCENARIO.bn
```

The page itself plays the program with a small script in `src/components/Boon.astro`; it does not run Boon.

## Contact

martin@kavik.cz
