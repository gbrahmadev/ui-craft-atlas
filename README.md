# ui-craft-atlas

A **zero-build**, interactive **UI Patterns, Visual Effects & Design-System Documentation** reference site built with pure HTML, modular CSS (design tokens, `@keyframes`, scroll-driven animations, 3D transforms, masks, glassmorphism), and lightweight vanilla ES modules.

Designed so engineers and designers can preview patterns live across themes, motion settings, and viewport sizes—and copy clean, framework-agnostic code directly into React, Next.js, Vue, or plain HTML.

---

## Features

- **Zero Build Step:** No `node_modules`, no bundler, no compilation step. Deploy straight to **GitHub Pages** from `main` or preview locally with any static server.
- **Live Mode Toolbar:**
  - **Themes:** `Light Editorial`, `Dark Contrast`, `Warm Coral`, `Pastel Study`
  - **Motion Toggle:** `Full Motion` vs. `Reduced Motion` (`prefers-reduced-motion` simulation)
  - **Viewport Frame:** `Desktop` vs. `Mobile (390px)`
- **Tabbed Code Viewer:** Inspect and copy `HTML`, `CSS`, and `JS` snippets with one click.
- **Engineering & Accessibility Notes:** Every recipe documents exact terminology, fallback strategies, and `aria-*` / pointer-capability requirements.

---

## Pattern Categories

1. **Foundations & Themes:** Fluid `clamp()` typography, gradient-clipped headlines, pastel category tokens, dual-surface contrast bands, tinted multi-stop shadows.
2. **Scroll & Motion:** Scroll-linked progress hairline, sticky scrollytelling track, soft-edge `mask-image` fades, SVG stroke-draw + pulse beacon + spark burst.
3. **Surfaces & 3D:** Glassmorphism + specular framing, pointer-tracking 3D tilt (desktop-only via `hover: hover`), CSS-only 3D stacked-edge book/card shelf.
4. **Interactive Widgets:** Multi-scene hero carousel, interactive AI follow-up chip card, dark radial-dial MCQ quiz, accessible disclosure FAQ accordion, portrait showreel + search/QR modal.

---

## Preview Locally or Deploy Free

### Local Preview
```bash
python -m http.server 4173
```
Then open `http://localhost:4173/`.

### Free GitHub Pages Deploy
1. Push to `main`.
2. In GitHub: **Settings -> Pages -> Deploy from a branch -> `main` / `/ (root)`**.
3. Live automatically at `https://<username>.github.io/ui-craft-atlas/`.

---

## License
MIT
