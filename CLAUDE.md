This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Static marketing website for 必然科技 (BIRANTECH, 青岛必然信息技术有限公司). Plain HTML/CSS/JS — no build step, no package manager, no framework, no test suite. There is no git repository in this directory.

## Development

- No build/lint/test commands exist. Edit the `.html`/`.css`/`.js` files directly.
- Preview by opening the HTML files in a browser or serving the directory with any static file server (e.g. `python3 -m http.server`).

## Architecture

- **Pages are standalone HTML files with no templating engine.** The `<header class="nav">` and `<footer class="footer">` markup is duplicated verbatim in every page (`index.html`, `about.html`, `ai.html`, `solutions.html`, `contact.html`, `solution-mes.html`, `case-mes.html`). When changing nav links, the tagline, or footer content, update every HTML file individually — there is no shared include.
- **`styles.css`** is the single global stylesheet for all pages, driven by CSS custom properties defined once in `:root` (colors like `--gold`, `--navy`, `--teal`; layout tokens like `--max`, `--radius`, `--ease`). Reuse these variables rather than hardcoding new colors/spacing.
- **`script.js`** is loaded on every page and does three unrelated things via feature-detected DOM lookups (safe to load on pages missing some elements):
  - nav scroll/mobile-toggle behavior (`#nav`, `#navToggle`, `#navLinks`)
  - injecting partner logos, industry cards, and trust-track logos as inline SVG strings into `#partnerGrid`, `#indGrid`, `#trustTrack` (only present on `index.html`)
  - a shared `IntersectionObserver` that adds the `.in` class to any `.reveal` element for scroll-in animations — new sections need the `reveal` class (and optional `style="--d:.08s"` stagger delay) to animate consistently with the rest of the site.
- **Detail pages follow a fixed template pattern**: `solution-*.html` (e.g. `solution-mes.html`) and `case-*.html` (e.g. `case-mes.html`) are minimal single-purpose pages using `.subhero` + `.detail-grid-section` > `.detail-card` blocks, linked from `index.html`/`solutions.html` cards. New solutions/cases should copy one of these files as a starting template rather than building new layout patterns.
- **`assets/`** holds the site's images/icons. `assets/mock/` contains per-product/capability illustration pairs, each with matching `.svg` and rendered `.png` versions, named by prefix: `p-*` for platform/product illustrations (`p-mes`, `p-iiot`, `p-energy`, `p-logi`, `p-med`, `p-mid`), `c-*` for capability illustrations (`c-fulfill`, `c-iot`, `c-portal`, `c-pv`, `c-supply`, `c-trace`), with `-b`/`-c` suffix variants for alternate crops/backgrounds.
- Site content is authored in Simplified Chinese (`lang="zh-CN"`); keep new copy consistent with the existing tone (short, declarative, industry-focused).
