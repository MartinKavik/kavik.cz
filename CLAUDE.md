# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Version Control

This repo uses **jj** (Jujutsu), not Git. Use `jj` commands for all version control operations.

## Commands

- `npm run dev` — start the local dev server on `http://localhost:4321`
- `npm run build` — create a production build in `dist/`
- `npm run preview` — preview the production build locally

## Architecture

This is a one-page Astro static site for Martin Kavík at kavik.cz.

- `src/pages/index.astro` — the whole page: content lists at the top, then markup and styles
- `src/pages/404.astro` — not-found page
- `src/layouts/Layout.astro` — head, meta tags and the script that sets the theme before first paint
- `src/components/Bust.astro` — the bust with its interactions (wakes up on "Email me", reads on "Read my CV", other stone on hover and click); picture layers are in `public/images/bust/`
- `src/components/Boon.astro` — the Boon section: wordmark, short text and one Boon program drawn as a circuit with running pulses; the wordmark, its lit bronze lines and the stone slabs are in `public/images/boon/`
- `src/boon/` — that program (`RUN.bn`, shown on the page) and its expected values (`SCENARIO.bn`); after a change, check both with the `boon` tool (see README) and match the script in `Boon.astro`
- `src/components/Heading.astro` — section heading that branches off the bronze trace
- `src/styles/global.css` — fonts, colour tokens and shared styles; dark theme via the `.theme-dark` class on the root element
- `astro.config.mjs` — redirects from the addresses of the previous multi-page site
- `public/` — fonts, images and `documents/cv.pdf`

Texts, colours and fonts match the general CV.

## Browser Automation Tools

The `tools/` directory contains Rust-based browser automation for visual debugging. Start these in order:

```bash
# Terminal 1: WebSocket server
cd tools && cargo run --release -- server start --port 9223

# Terminal 2: Launch Chromium with extension
cd tools && cargo run --release -- browser launch --ws-port 9223
```

### CLI Commands

```bash
cargo run --release -- exec --port 9223 screenshot -o /tmp/screenshot.png
cargo run --release -- exec --port 9223 resize --preset mobile   # 375x667
cargo run --release -- exec --port 9223 resize --preset tablet   # 768x1024
cargo run --release -- exec --port 9223 resize --preset desktop  # 1024x768
cargo run --release -- exec --port 9223 resize --preset large    # 1440x900
cargo run --release -- exec --port 9223 resize --width 800 --height 600
cargo run --release -- exec --port 9223 navigate --url "http://localhost:4321/#about"
cargo run --release -- exec --port 9223 status
```

Port 9223 is used because 9222 is reserved for boon extension.
