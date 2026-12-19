# ui-craft-atlas

A **zero-build**, interactive **UI Engineering, Motion & Design-System Cookbook** built with pure HTML, modular CSS (design tokens, `linear()` springs, scroll-driven animations, masks, 3D transforms, glassmorphism, neo-brutalism, claymorphism), and lightweight vanilla ES modules.

Designed as an evergreen frontend reference so engineers can browse standard UI terminology, test interactions live across 6 theme aesthetics and motion modes, and copy framework-agnostic code directly into any stack.

---

## Live Mode Controls

- **6 Aesthetic Themes:** `Light`, `Dark`, `Neo-Brutal`, `Clay`, `Warm Coral`, `Cyber Neon`
- **Motion Toggle:** `Motion: Full` vs. `Motion: Reduced` (`prefers-reduced-motion` testing)
- **Viewport Frame:** `Desktop` vs. `Mobile (390px)`
- **Code Tabs:** Copyable `HTML`, `CSS`, and `JS` snippets for every recipe

---

## Cookbook Categories

1. **Encyclopedia:** Interactive **UI & Motion Terminology Glossary** (22+ industry terms with category filters and direct jump-links to live recipes).
2. **Physics & Micro-Interactions:**
   - Rubber-Band Overscroll & Elastic Pull Physics (exponential damping + `linear()` snap-back)
   - Magnetic CTA Pill & `linear()` Spring vs. `cubic-bezier` Comparison
   - Stacked Toast Deck (Sonner-style) & Optimistic UI Rollback
3. **Layout & Navigation:**
   - Bento Grid & Cursor Spotlight Illumination
   - Command Palette (`Cmd/Ctrl + K`) & Keyboard Quick-Jump
   - Infinite Marquee Ticker & CSS Scroll-Snap Carousel
4. **Scroll & Modern Web APIs:**
   - Scroll-Linked Progress Hairline, Sticky Track & View Transitions API
   - Skeleton Shimmer & Blur-Up Perceived Performance States
5. **Surfaces, Aesthetics & Controls:**
   - Glassmorphism, Soft-Edge `mask-image` & Pointer 3D Tilt
   - Aesthetic Modes Matrix (Neo-Brutalism vs. Claymorphism vs. Tinted Shadows)
   - Fluid `clamp()` Typography, Segmented Control & Progressive Disclosure

---

## Preview Locally or Deploy Free

```bash
python -m http.server 4173
```
Deployed directly from `main` on **GitHub Pages** with zero build step.

---

## License
MIT
