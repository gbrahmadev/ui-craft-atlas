/**
 * Complete UI Engineering, Aesthetics & Motion Cookbook catalog.
 * Every demo renderer constructs DOM safely without innerHTML.
 */

(function () {
  function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const GLOSSARY_ENTRIES = [
  // Visual Aesthetics & Design Systems
  { term: "Minimalism (Light Editorial)", group: "Visual Aesthetics", target: "aesthetic-modes-matrix", desc: "Generous whitespace, restrained neutral palette, single accent, and strict typographic hierarchy." },
  { term: "Swiss International Style", group: "Visual Aesthetics", target: "aesthetic-modes-matrix", desc: "Mathematical grids, zero border-radius, crisp 1px rules, bold sans-serifs, and stark vermilion accents." },
  { term: "Glassmorphism", group: "Visual Aesthetics", target: "glass-mask-tilt", desc: "Translucent backdrop-filter blur + saturation paired with crisp specular borders over vibrant backdrops." },
  { term: "Liquid Glass", group: "Visual Aesthetics", target: "aesthetic-modes-matrix", desc: "Refractive, high-luminance frosted glass with fluid specular highlights and soft multi-hue gradients." },
  { term: "Neumorphism (Soft UI)", group: "Visual Aesthetics", target: "aesthetic-modes-matrix", desc: "Monochromatic extruded surfaces combining opposing light and dark soft shadows." },
  { term: "Claymorphism", group: "Visual Aesthetics", target: "aesthetic-modes-matrix", desc: "Playful inflated 3D pastel surfaces built with outer drop shadows and dual inner highlights." },
  { term: "Tactile Skeuomorphism", group: "Visual Aesthetics", target: "aesthetic-modes-matrix", desc: "Digital surfaces mimicking real-world brushed metal, gradients, bevels, and physical hardware." },
  { term: "Neo-Brutalism", group: "Visual Aesthetics", target: "aesthetic-modes-matrix", desc: "High-contrast saturated fills, thick black borders, and sharp zero-blur offset shadows." },
  { term: "Aurora / Mesh Gradients", group: "Visual Aesthetics", target: "aesthetic-modes-matrix", desc: "Flowing, atmospheric multi-stop radial gradients layered behind dark or translucent surfaces." },
  { term: "Terminal / Hacker CRT", group: "Visual Aesthetics", target: "aesthetic-modes-matrix", desc: "Monospace CLI aesthetic with phosphor green/amber text, zero radii, and crisp hairline frames." },
  { term: "Tinted Elevation Shadows", group: "Visual Aesthetics", target: "aesthetic-modes-matrix", desc: "Hue-matched translucent shadows replacing muddy pure-black drop shadows." },

  // Physics, Micro-Interactions & Motion
  { term: "Rubber-Band Overscroll", group: "Physics & Motion", target: "rubber-band-overscroll", desc: "Exponential elastic resistance past scroll boundaries with spring snap-back on release." },
  { term: "CSS linear() Spring Easing", group: "Physics & Motion", target: "magnetic-spring-cta", desc: "Multi-point CSS easing approximating real spring overshoot without JS animation loops." },
  { term: "Magnetic CTA Pull", group: "Physics & Motion", target: "magnetic-spring-cta", desc: "Subtle cursor-tracking translation on buttons/cards that settles back via spring easing." },
  { term: "Kinetic Typography", group: "Physics & Motion", target: "fluid-type-disclosure", desc: "Dynamic scaling, tracking, or gradient-clipped display copy that responds to viewport or scroll." },
  { term: "Scroll-Driven Animations", group: "Physics & Motion", target: "scroll-view-transitions", desc: "CSS animation-timeline: scroll() / view() tying keyframes to scroll progress instead of time." },
  { term: "Haptic & Audio Feedback Pairing", group: "Physics & Motion", target: "toast-optimistic-ui", desc: "Synchronizing subtle sound/vibration cues with visual state confirmations." },
  { term: "Celebratory Micro-Feedback", group: "Physics & Motion", target: "toast-optimistic-ui", desc: "Brief particle bursts or spring badges confirming milestone completion without blocking flow." },
  { term: "Reduced-Motion Degradation", group: "Physics & Motion", target: "fluid-type-disclosure", desc: "Honoring prefers-reduced-motion: reduce by disabling parallax/loops while keeping state clear." },

  // Layout, Spatial & Navigation
  { term: "Bento Grid", group: "Layout & Navigation", target: "bento-spotlight-grid", desc: "Asymmetric multi-span grid layout packing heterogeneous feature cards cleanly." },
  { term: "Cursor Spotlight Hover", group: "Layout & Navigation", target: "bento-spotlight-grid", desc: "Pointer-tracked radial gradient glow illuminating cards under the cursor." },
  { term: "Split Pane (Master-Detail)", group: "Layout & Navigation", target: "split-pane-inline-edit", desc: "Resizable dual-panel workspace keeping collection navigation visible beside detail editing." },
  { term: "Command Palette (Cmd+K)", group: "Layout & Navigation", target: "command-palette", desc: "Keyboard-first modal launcher with live fuzzy filtering and arrow-key navigation." },
  { term: "Radial Context Menu", group: "Layout & Navigation", target: "radial-menu-fitts", desc: "Circular menu placing options equidistant from the trigger point per Fitts's Law." },
  { term: "Infinite Marquee Ticker", group: "Layout & Navigation", target: "marquee-scroll-snap", desc: "Seamless duplicated-track horizontal loop with edge masking and hover pause." },
  { term: "CSS Scroll-Snap Carousel", group: "Layout & Navigation", target: "marquee-scroll-snap", desc: "Native scroll-snap-type carousel locking cards cleanly without heavy JS sliders." },
  { term: "Sticky Scrollytelling Track", group: "Layout & Navigation", target: "scroll-view-transitions", desc: "Pinned visual stage paired with scrolling narrative steps." },

  // Performance & State UX
  { term: "List Virtualization (Windowing)", group: "Performance & State", target: "virtualized-drag-empty", desc: "Rendering only visible viewport rows (+ buffer) so 10k+ row lists scroll at 60fps." },
  { term: "Optimistic UI (with Rollback)", group: "Performance & State", target: "toast-optimistic-ui", desc: "Immediate UI state update before server ACK, with clean rollback and toast on error." },
  { term: "Skeleton Shimmer", group: "Performance & State", target: "skeleton-blur-up", desc: "Placeholder layout geometry swept by a CSS gradient to signal active loading." },
  { term: "Blur-Up Image Placeholder", group: "Performance & State", target: "skeleton-blur-up", desc: "Low-res blurred preview transitioning smoothly into full-resolution media." },
  { term: "Empty State & Zero-State CTA", group: "Performance & State", target: "virtualized-drag-empty", desc: "Turning blank zero-data containers into helpful onboarding prompts with a clear CTA." },
  { term: "Inline Editing", group: "Performance & State", target: "split-pane-inline-edit", desc: "Click-to-edit text transforming directly into an input with Enter/blur save and Escape cancel." },
  { term: "Stacked Toast Deck", group: "Performance & State", target: "toast-optimistic-ui", desc: "Animated notification stack supporting non-blocking feedback and undo/rollback." },
  { term: "Zero-CLS Layout Stability", group: "Performance & State", target: "skeleton-blur-up", desc: "Reserving explicit aspect ratios and dimensions so async data never shifts page elements." },

  // Direct Manipulation & Modern APIs
  { term: "Drag & Drop + Keyboard Reorder", group: "Direct Manipulation & APIs", target: "virtualized-drag-empty", desc: "Direct pointer reordering paired with accessible Up/Down keyboard controls." },
  { term: "Fitts's Law Target Sizing", group: "Direct Manipulation & APIs", target: "radial-menu-fitts", desc: "Minimizing pointer travel distance and maximizing target area for frequent actions." },
  { term: "Soft-Edge CSS Masking", group: "Direct Manipulation & APIs", target: "marquee-scroll-snap", desc: "Linear-gradient mask-image fading overflowing edges cleanly into any background." },
  { term: "Pointer 3D Perspective Tilt", group: "Direct Manipulation & APIs", target: "glass-mask-tilt", desc: "CSS perspective + rotateX/Y variables gated to hover-capable fine pointers." },
  { term: "View Transitions API", group: "Direct Manipulation & APIs", target: "scroll-view-transitions", desc: "Browser-native DOM state morphing via document.startViewTransition() snapshots." },
  { term: "CSS Anchor Positioning", group: "Direct Manipulation & APIs", target: "radial-menu-fitts", desc: "Native anchor() / position-area positioning for tooltips and popovers without JS geometry." },
  { term: "Native <dialog> Top Layer", group: "Direct Manipulation & APIs", target: "command-palette", desc: "Browser-managed focus trap, ::backdrop blur, and Escape handling via showModal()." },

  // Typography & Accessibility
  { term: "Fluid clamp() Typography", group: "Typography & A11y", target: "fluid-type-disclosure", desc: "Viewport-interpolated font sizing with tight display tracking and gradient clipping." },
  { term: "Progressive Disclosure", group: "Typography & A11y", target: "fluid-type-disclosure", desc: "Deferring secondary detail behind accessible aria-expanded disclosures and tabs." },
  { term: "Segmented Controls (tablist)", group: "Typography & A11y", target: "fluid-type-disclosure", desc: "Mutually exclusive pill switchers using role=\"tablist\" and aria-selected." },
  { term: "ARIA Live Regions & Focus Rings", group: "Typography & A11y", target: "toast-optimistic-ui", desc: "Announcing async updates via aria-live=\"polite\" and preserving clear keyboard focus." },
];

const PATTERNS = [
  {
    id: "ui-glossary",
    category: "Encyclopedia",
    title: "Complete UI, Aesthetics & Motion Glossary (46 Terms)",
    summary:
      "Browse all modern UI aesthetics, physics/motion techniques, layout patterns, perceived-performance strategies, and Web APIs—filter by category and jump straight to live recipes.",
    searchKeywords: "glossary encyclopedia terminology neumorphism swiss brutalism liquid glass skeuomorphism aurora virtualization split pane radial menu",
    whenToUse:
      "Use as a design-system checklist when kicking off a product, reviewing PRs, or aligning terminology across design and frontend engineering.",
    accessibility:
      "Every recipe highlights corresponding WCAG / ARIA and prefers-reduced-motion requirements.",
    references: [
      { label: "MDN: CSS & Web APIs", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { label: "W3C ARIA Authoring Practices", url: "https://www.w3.org/WAI/ARIA/apg/" },
    ],
    code: {
      html: `<!-- Filterable encyclopedia rendered safely via DOM APIs -->`,
      css: `.glossary-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 12px;\n}`,
      js: `// Filter entries by category and jump directly to the live interactive recipe.`,
    },
    renderDemo(root, ctx) {
      const wrap = el("div", "demo-stack");
      const groups = ["All", ...new Set(GLOSSARY_ENTRIES.map((g) => g.group))];
      let selectedGroup = "All";

      const controls = el("div", "glossary-controls");
      const countLine = el("p", "pattern-summary", "");
      const grid = el("div", "glossary-grid");

      function drawGrid() {
        grid.replaceChildren();
        const items =
          selectedGroup === "All"
            ? GLOSSARY_ENTRIES
            : GLOSSARY_ENTRIES.filter((g) => g.group === selectedGroup);

        countLine.textContent = `Showing ${items.length} of ${GLOSSARY_ENTRIES.length} documented terms.`;

        for (const item of items) {
          const card = el("article", "glossary-card");
          const top = el("div");
          top.append(
            el("span", "glossary-tag", item.group),
            el("h3", "", item.term),
            el("p", "", item.desc)
          );
          const openBtn = el("button", "demo-btn secondary", "Open Live Recipe");
          openBtn.type = "button";
          openBtn.addEventListener("click", () => ctx.navigateToPattern(item.target));
          card.append(top, openBtn);
          grid.appendChild(card);
        }
      }

      groups.forEach((grp) => {
        const pill = el("button", "mode-pill", grp);
        pill.type = "button";
        pill.setAttribute("aria-pressed", String(grp === selectedGroup));
        pill.addEventListener("click", () => {
          selectedGroup = grp;
          Array.from(controls.children).forEach((c) =>
            c.setAttribute("aria-pressed", String(c.textContent === grp))
          );
          drawGrid();
        });
        controls.appendChild(pill);
      });

      drawGrid();
      wrap.append(controls, countLine, grid);
      root.appendChild(wrap);
    },
  },
  {
    id: "aesthetic-modes-matrix",
    category: "Aesthetics & Themes",
    title: "10-Style Aesthetic Matrix (Interactive Theme Switcher)",
    summary:
      "Compare Minimalism, Swiss Grid, Neo-Brutalism, Neumorphism, Claymorphism, Skeuomorphism, Liquid Glass, Aurora Mesh, Terminal CRT, and Cyber Neon—click any card to apply its live theme across the entire docs site.",
    searchKeywords: "minimalism swiss grid neo-brutalism neumorphism soft ui claymorphism skeuomorphism liquid glass aurora terminal crt cyber neon",
    whenToUse:
      "Select a coherent visual language early in a project rather than mixing conflicting shadow, border, and radius metaphors.",
    accessibility:
      "Watch contrast carefully on Neumorphism and Glassmorphism; pair light pastel Clay surfaces with dark ink and keep focus rings high-contrast.",
    references: [
      { label: "WCAG Contrast Minimum", url: "https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html" },
    ],
    code: {
      html: `<button class="aes-card aes-swiss">Swiss International</button>\n<button class="aes-card aes-neu">Neumorphism</button>`,
      css: `.aes-swiss { border-radius: 0; border-top: 4px solid #e12d1d; }\n.aes-neu { background: #e6ebf2; box-shadow: 6px 6px 12px #c5ccd6, -6px -6px 12px #fff; }`,
      js: `card.addEventListener("click", () => setTheme(card.dataset.themeId));`,
    },
    renderDemo(root, ctx) {
      const styles = [
        ["aes-minimal", "light-editorial", "Minimalism", "Crisp whitespace, clean 1px hairlines, subtle elevation."],
        ["aes-swiss", "swiss-grid", "Swiss International", "Zero radii, rigid grid rules, stark vermilion accent."],
        ["aes-brutal", "neo-brutalist", "Neo-Brutalism", "High-contrast fills, 2px ink borders, hard offset shadow."],
        ["aes-neu", "neumorphic", "Neumorphism (Soft UI)", "Monochromatic extruded light/dark opposing shadows."],
        ["aes-clay", "claymorphic", "Claymorphism", "Inflated pastel depth with dual inner + outer shadows."],
        ["aes-skeuo", "skeuomorphic", "Tactile Skeuomorphic", "Warm brushed gradients, bevels, and embossed highlights."],
        ["aes-liquid", "liquid-glass", "Liquid Glass", "Luminous translucent frost with specular edge highlights."],
        ["aes-aurora", "aurora-mesh", "Aurora Mesh", "Atmospheric multi-hue radial glow over deep slate."],
        ["aes-terminal", "terminal-crt", "Terminal / Hacker CRT", "Monospace phosphor green over pitch-dark grid."],
        ["aes-neon", "cyber-neon", "Cyber Neon", "Midnight canvas with electric cyan border glow."],
      ];
      const wrap = el("div", "demo-stack");
      const note = el("p", "pattern-summary", "Click any aesthetic card below to switch the live site theme immediately.");
      const grid = el("div", "aesthetic-grid");

      for (const [cls, themeId, name, desc] of styles) {
        const card = el("button", `aes-card ${cls}`);
        card.type = "button";
        card.append(el("strong", "", name), el("small", "", desc));
        card.addEventListener("click", () => ctx.setTheme(themeId));
        grid.appendChild(card);
      }

      wrap.append(note, grid);
      root.appendChild(wrap);
    },
  },
  {
    id: "rubber-band-overscroll",
    category: "Physics & Motion",
    title: "Rubber-Band Overscroll & Elastic Pull Physics",
    summary:
      "Applies exponential damping as a user drags past a boundary—creating tactile elastic resistance—and snaps back using a CSS linear() spring curve on release.",
    searchKeywords: "overscroll elastic damping pull to refresh spring snap",
    whenToUse:
      "Pull-to-refresh mobile feeds, bottom-sheet drawers, swipe-to-dismiss cards, and physical boundary feedback.",
    accessibility:
      "Always pair gesture triggers with a standard button fallback for keyboard/switch users and snap immediately under Reduced Motion.",
    references: [
      { label: "MDN: overscroll-behavior", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior" },
      { label: "MDN: Pointer Events", url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events" },
    ],
    code: {
      html: `<div class="elastic-viewport">\n  <div class="elastic-backdrop-hint">Release to refresh feed</div>\n  <div class="elastic-sheet">Drag downward</div>\n</div>`,
      css: `.elastic-sheet { transform: translateY(var(--pull-y, 0px)); }\n.elastic-sheet.snapping { transition: transform 520ms var(--ease-spring); }`,
      js: `const maxPull = 110;\nconst damped = maxPull * (1 - Math.exp(-Math.max(0, rawDelta) / maxPull));`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const viewport = el("div", "elastic-viewport");
      const hint = el("div", "elastic-backdrop-hint", "Keep pulling for elastic resistance...");
      const sheet = el("div", "elastic-sheet");
      const title = el("strong", "", "Drag Downward Inside This Card");
      const readout = el("p", "pattern-summary", "Pull offset: 0px (exponentially damped)");
      sheet.append(title, readout);
      viewport.append(hint, sheet);

      let dragging = false;
      let startY = 0;
      const maxPull = 110;

      viewport.addEventListener("pointerdown", (e) => {
        dragging = true;
        startY = e.clientY;
        sheet.classList.remove("snapping");
        viewport.setPointerCapture(e.pointerId);
      });

      viewport.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const delta = Math.max(0, e.clientY - startY);
        const damped = maxPull * (1 - Math.exp(-delta / maxPull));
        sheet.style.setProperty("--pull-y", `${damped.toFixed(1)}px`);
        readout.textContent = `Raw drag: ${Math.round(delta)}px -> Elastic offset: ${damped.toFixed(1)}px`;
        hint.textContent = damped > 62 ? "Release to trigger refresh!" : "Keep pulling for elastic resistance...";
      });

      const release = () => {
        if (!dragging) return;
        dragging = false;
        sheet.classList.add("snapping");
        sheet.style.setProperty("--pull-y", "0px");
        readout.textContent = "Snapped back via spring easing (0px)";
      };
      viewport.addEventListener("pointerup", release);
      viewport.addEventListener("pointercancel", release);

      wrap.appendChild(viewport);
      root.appendChild(wrap);
    },
  },
  {
    id: "magnetic-spring-cta",
    category: "Physics & Motion",
    title: "Magnetic CTA Pull & CSS linear() Spring Easing",
    summary:
      "Attracts primary action buttons gently toward the hovering cursor and compares modern CSS linear() overshoot spring physics against standard cubic-bezier easing.",
    searchKeywords: "magnetic button spring linear easing overshoot physics",
    whenToUse:
      "High-priority hero CTAs, tactile dock icons, and interactive toggle comparisons.",
    accessibility:
      "Keep magnetic displacement subtle (<= 10px) so targets never dodge the pointer; disable motion under Reduced Motion.",
    references: [
      { label: "MDN: linear() easing function", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function#linear()_function" },
    ],
    code: {
      html: `<button class="demo-btn magnetic-btn">Deploy Preview</button>`,
      css: `--ease-spring: linear(0, 0.009, 0.035 2.1%, 0.723 12.9%, 1.077 23.6%, 1.116 30.8%, 1);\n.magnetic-btn { transform: translate(var(--mag-x, 0px), var(--mag-y, 0px)); }`,
      js: `// Offset button center toward pointer * 0.24 on pointermove; reset to 0 on pointerleave.`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const zone = el("div", "magnetic-zone");
      ["Start Free Sandbox", "Inspect Live Logs"].forEach((label, idx) => {
        const btn = el("button", idx === 0 ? "demo-btn magnetic-btn" : "demo-btn secondary magnetic-btn", label);
        btn.type = "button";
        btn.addEventListener("pointermove", (e) => {
          if (document.documentElement.dataset.motion === "reduced") return;
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.24;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
          btn.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
          btn.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
        });
        btn.addEventListener("pointerleave", () => {
          btn.style.setProperty("--mag-x", "0px");
          btn.style.setProperty("--mag-y", "0px");
        });
        zone.appendChild(btn);
      });

      const track = el("div", "spring-track");
      const laneA = el("div", "spring-lane");
      laneA.appendChild(el("div", "spring-puck linear-spring"));
      const laneB = el("div", "spring-lane");
      laneB.appendChild(el("div", "spring-puck standard-ease"));
      const compareBtn = el("button", "demo-btn secondary", "Compare CSS linear() Spring vs cubic-bezier");
      compareBtn.type = "button";
      compareBtn.addEventListener("click", () => {
        laneA.classList.toggle("moved");
        laneB.classList.toggle("moved");
      });

      track.append(
        el("small", "", "Top: CSS linear() spring (overshoots) | Bottom: cubic-bezier ease-out"),
        laneA,
        laneB,
        compareBtn
      );
      wrap.append(zone, track);
      root.appendChild(wrap);
    },
  },
  {
    id: "bento-spotlight-grid",
    category: "Layout & Navigation",
    title: "Bento Grid & Cursor Spotlight Illumination",
    summary:
      "Packs heterogeneous feature cards into an asymmetric multi-span CSS Grid while tracking cursor coordinates into --spot-x / --spot-y radial spotlight gradients.",
    searchKeywords: "bento grid spotlight hover radial gradient glow",
    whenToUse:
      "Product feature showcases, telemetry overviews, and modular marketing grids.",
    accessibility:
      "Keep spotlight gradients purely decorative (pointer-events: none) so foreground text contrast stays intact.",
    references: [
      { label: "MDN: CSS Grid Layout", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout" },
    ],
    code: {
      html: `<div class="bento-grid"><article class="bento-card wide">...</article></div>`,
      css: `.bento-card::before { background: radial-gradient(220px circle at var(--spot-x) var(--spot-y), color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%); }`,
      js: `card.addEventListener("pointermove", (e) => { /* set --spot-x and --spot-y */ });`,
    },
    renderDemo(root) {
      const cards = [
        ["wide", "Edge Routing Telemetry", "Sub-25ms global routing across 38 regions with live health probes."],
        ["", "Schema Guard", "Strict runtime contract validation on every payload."],
        ["", "Zero-Downtime Rollbacks", "Instant immutable pointer swap between release snapshots."],
        ["wide", "Unified Observability Stream", "Correlated traces, structured logs, and latency percentiles in one view."],
      ];
      const grid = el("div", "bento-grid");
      for (const [span, title, desc] of cards) {
        const card = el("article", `bento-card ${span}`.trim());
        card.append(el("strong", "", title), el("p", "pattern-summary", desc));
        card.addEventListener("pointermove", (e) => {
          if (document.documentElement.dataset.motion === "reduced") return;
          const r = card.getBoundingClientRect();
          card.style.setProperty("--spot-x", `${(e.clientX - r.left).toFixed(1)}px`);
          card.style.setProperty("--spot-y", `${(e.clientY - r.top).toFixed(1)}px`);
          card.style.setProperty("--spot-opacity", "1");
        });
        card.addEventListener("pointerleave", () => {
          card.style.setProperty("--spot-opacity", "0");
        });
        grid.appendChild(card);
      }
      root.appendChild(grid);
    },
  },
  {
    id: "split-pane-inline-edit",
    category: "Layout & Navigation",
    title: "Resizable Split Pane (Master-Detail) & Inline Editing",
    summary:
      "Divides a workspace into resizable left/right panes via a draggable handle, paired with click-to-edit inline text fields supporting Enter/blur commit and Escape cancel.",
    searchKeywords: "split pane master detail resizable divider inline editing",
    whenToUse:
      "Mail clients, issue trackers, IDE inspectors, and data tables where users edit titles without opening modals.",
    accessibility:
      "Expose keyboard arrow support on the divider (role=\"separator\") and clear hover/focus affordances on inline-editable titles.",
    references: [
      { label: "ARIA Window Splitter Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/" },
    ],
    code: {
      html: `<div class="split-pane">\n  <div class="split-col">Master list</div>\n  <div class="split-divider" role="separator" tabindex="0">||</div>\n  <div class="split-col">Detail + inline edit</div>\n</div>`,
      css: `.split-pane {\n  display: grid;\n  grid-template-columns: var(--split-left, 42%) 10px minmax(0, 1fr);\n}`,
      js: `divider.addEventListener("pointermove", (e) => {\n  const pct = Math.min(70, Math.max(25, ((e.clientX - rect.left) / rect.width) * 100));\n  pane.style.setProperty("--split-left", \`\${pct.toFixed(1)}%\`);\n});`,
    },
    renderDemo(root) {
      const items = [
        { title: "Q4 Infrastructure Spec", notes: "Click the heading on the right to edit it inline (Enter saves, Escape cancels)." },
        { title: "Design Token Migration", notes: "Drag the vertical center handle left/right to resize the master-detail split." },
      ];
      let selected = 0;

      const pane = el("div", "split-pane");
      const leftCol = el("div", "split-col");
      const divider = el("div", "split-divider", "||");
      divider.setAttribute("role", "separator");
      divider.setAttribute("tabindex", "0");
      divider.setAttribute("aria-orientation", "vertical");
      const rightCol = el("div", "split-col");

      function draw() {
        leftCol.replaceChildren();
        rightCol.replaceChildren();

        items.forEach((it, idx) => {
          const btn = el("button", "nav-item", it.title);
          btn.type = "button";
          if (idx === selected) btn.setAttribute("aria-current", "page");
          btn.addEventListener("click", () => {
            selected = idx;
            draw();
          });
          leftCol.appendChild(btn);
        });

        const current = items[selected];
        const editTrigger = el("button", "inline-edit-trigger", current.title);
        editTrigger.type = "button";
        editTrigger.title = "Click to edit inline";
        editTrigger.addEventListener("click", () => {
          const input = el("input", "inline-input");
          input.type = "text";
          input.value = current.title;
          rightCol.replaceChild(input, editTrigger);
          input.focus();
          input.select();

          let settled = false;
          const commit = () => {
            if (settled) return;
            settled = true;
            const next = input.value.trim();
            if (next) current.title = next;
            draw();
          };
          input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") commit();
            if (e.key === "Escape") {
              settled = true;
              draw();
            }
          });
          input.addEventListener("blur", commit);
        });

        rightCol.append(el("small", "", "Inline Editable Title"), editTrigger, el("p", "pattern-summary", current.notes));
      }

      let resizing = false;
      divider.addEventListener("pointerdown", (e) => {
        resizing = true;
        divider.setPointerCapture(e.pointerId);
      });
      divider.addEventListener("pointermove", (e) => {
        if (!resizing) return;
        const r = pane.getBoundingClientRect();
        const pct = Math.min(72, Math.max(24, ((e.clientX - r.left) / r.width) * 100));
        pane.style.setProperty("--split-left", `${pct.toFixed(1)}%`);
      });
      const stopResize = () => { resizing = false; };
      divider.addEventListener("pointerup", stopResize);
      divider.addEventListener("pointercancel", stopResize);

      draw();
      pane.append(leftCol, divider, rightCol);
      root.appendChild(pane);
    },
  },
  {
    id: "radial-menu-fitts",
    category: "Layout & Navigation",
    title: "Radial Context Menu (Fitts's Law) & CSS Anchor Concepts",
    summary:
      "Opens an equidistant circular action wheel around the trigger hub so every option sits at equal pointer travel distance (Fitts's Law)—complemented by CSS Anchor Positioning notes.",
    searchKeywords: "radial menu circular context menu fitts law anchor positioning popover",
    whenToUse:
      "Canvas tools, creative editors, and quick-action floating triggers where minimizing mouse travel speeds workflows.",
    accessibility:
      "Support keyboard activation and arrow cycling; ensure adequate margin so radial items never clip at viewport edges.",
    references: [
      { label: "MDN: CSS Anchor Positioning", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning" },
    ],
    code: {
      html: `<div class="radial-hub"><button>Actions</button>...</div>`,
      css: `.radial-hub.open .radial-item {\n  transform: translate(calc(-50% + var(--rx)), calc(-50% + var(--ry))) scale(1);\n}`,
      js: `const angle = (idx / total) * Math.PI * 2;\nitem.style.setProperty("--rx", \`\${Math.cos(angle) * 76}px\`);\nitem.style.setProperty("--ry", \`\${Math.sin(angle) * 76}px\`);`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const stage = el("div", "radial-stage");
      const hub = el("div", "radial-hub");
      const centerBtn = el("button", "demo-btn", "+");
      centerBtn.type = "button";
      centerBtn.setAttribute("aria-expanded", "false");
      centerBtn.setAttribute("aria-label", "Toggle radial action menu");

      const status = el("p", "pattern-summary", "Click the + hub button to expand equidistant radial actions.");
      const actions = ["Pin", "Share", "Fork", "Export", "Inspect", "Lock"];
      const radius = 78;

      actions.forEach((label, idx) => {
        const angle = (idx / actions.length) * Math.PI * 2 - Math.PI / 2;
        const item = el("button", "radial-item", label);
        item.type = "button";
        item.style.setProperty("--rx", `${(Math.cos(angle) * radius).toFixed(1)}px`);
        item.style.setProperty("--ry", `${(Math.sin(angle) * radius).toFixed(1)}px`);
        item.addEventListener("click", () => {
          status.textContent = `Selected radial action: "${label}" (78px equal travel distance).`;
          hub.classList.remove("open");
          centerBtn.setAttribute("aria-expanded", "false");
        });
        hub.appendChild(item);
      });

      centerBtn.addEventListener("click", () => {
        const open = hub.classList.toggle("open");
        centerBtn.setAttribute("aria-expanded", String(open));
      });

      hub.appendChild(centerBtn);
      stage.appendChild(hub);
      wrap.append(stage, status);
      root.appendChild(wrap);
    },
  },
  {
    id: "virtualized-drag-empty",
    category: "Performance & State",
    title: "List Virtualization (10k Rows), Drag/Keyboard Reorder & Empty State",
    summary:
      "Renders only visible rows inside a 10,000-item scrollable window, pairs pointer drag-and-drop with accessible Up/Down reorder buttons, and toggles a zero-data Empty State CTA.",
    searchKeywords: "virtualization windowing 10000 rows drag drop reorder keyboard empty state onboarding",
    whenToUse:
      "Log viewers, large tables, Kanban/task queues, and onboarding zero-data states.",
    accessibility:
      "Never ship drag-and-drop without keyboard Up/Down fallback controls; make empty states actionable.",
    references: [
      { label: "MDN: HTML Drag and Drop API", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API" },
    ],
    code: {
      html: `<div class="virtual-viewport"><div class="virtual-spacer"></div></div>`,
      css: `.virtual-row { position: absolute; left: 0; right: 0; height: 36px; }`,
      js: `const start = Math.max(0, Math.floor(scrollTop / rowH) - 2);\nconst end = Math.min(total, Math.ceil((scrollTop + viewH) / rowH) + 2);`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");

      // 1. Virtualized 10,000 row window
      const total = 10000;
      const rowH = 36;
      const vStatus = el("small", "", "Virtualized 10,000 rows — rendering only ~8 DOM nodes.");
      const viewport = el("div", "virtual-viewport");
      const spacer = el("div", "virtual-spacer");
      spacer.style.height = `${total * rowH}px`;
      viewport.appendChild(spacer);

      function renderWindow() {
        const scrollTop = viewport.scrollTop;
        const viewH = viewport.clientHeight || 180;
        const start = Math.max(0, Math.floor(scrollTop / rowH) - 2);
        const end = Math.min(total, Math.ceil((scrollTop + viewH) / rowH) + 2);
        spacer.replaceChildren();
        for (let i = start; i < end; i++) {
          const row = el("div", "virtual-row");
          row.style.top = `${i * rowH}px`;
          row.append(el("span", "", `Event Log #${i + 1}`), el("small", "", `${(i % 40) + 12}ms`));
          spacer.appendChild(row);
        }
        vStatus.textContent = `Virtualized 10,000 rows — showing indices ${start + 1}..${end} (${end - start} DOM nodes)`;
      }
      viewport.addEventListener("scroll", renderWindow);
      renderWindow();

      // 2. Accessible Drag/Keyboard Reorder + Empty State toggle
      let tasks = ["Audit contrast ratios", "Configure CSP headers", "Verify Reduced Motion"];
      let dragIdx = -1;
      const listBox = el("div", "demo-stack");
      const toggleEmptyBtn = el("button", "demo-btn secondary", "Clear All (Preview Empty State)");
      toggleEmptyBtn.type = "button";

      function drawTasks() {
        listBox.replaceChildren();
        if (tasks.length === 0) {
          const empty = el("div", "empty-state-box");
          const restore = el("button", "demo-btn", "Restore Sample Tasks");
          restore.type = "button";
          restore.addEventListener("click", () => {
            tasks = ["Audit contrast ratios", "Configure CSP headers", "Verify Reduced Motion"];
            drawTasks();
          });
          empty.append(
            el("strong", "", "All Clear — Zero Open Tasks"),
            el("p", "pattern-summary", "Empty states turn blank screens into clear onboarding actions."),
            restore
          );
          listBox.appendChild(empty);
          toggleEmptyBtn.hidden = true;
          return;
        }

        toggleEmptyBtn.hidden = false;
        const ul = el("div", "reorder-list");
        tasks.forEach((label, idx) => {
          const item = el("div", "reorder-item");
          item.draggable = true;
          item.addEventListener("dragstart", () => { dragIdx = idx; });
          item.addEventListener("dragover", (e) => e.preventDefault());
          item.addEventListener("drop", () => {
            if (dragIdx < 0 || dragIdx === idx) return;
            const [moved] = tasks.splice(dragIdx, 1);
            tasks.splice(idx, 0, moved);
            dragIdx = -1;
            drawTasks();
          });

          const controls = el("div", "demo-row");
          const up = el("button", "copy-btn", "Up");
          up.type = "button";
          up.disabled = idx === 0;
          up.addEventListener("click", () => {
            [tasks[idx - 1], tasks[idx]] = [tasks[idx], tasks[idx - 1]];
            drawTasks();
          });
          const down = el("button", "copy-btn", "Down");
          down.type = "button";
          down.disabled = idx === tasks.length - 1;
          down.addEventListener("click", () => {
            [tasks[idx + 1], tasks[idx]] = [tasks[idx], tasks[idx + 1]];
            drawTasks();
          });
          controls.append(up, down);
          item.append(el("span", "", `:: ${label}`), controls);
          ul.appendChild(item);
        });
        listBox.appendChild(ul);
      }

      toggleEmptyBtn.addEventListener("click", () => {
        tasks = [];
        drawTasks();
      });
      drawTasks();

      wrap.append(vStatus, viewport, toggleEmptyBtn, listBox);
      root.appendChild(wrap);
    },
  },
  {
    id: "command-palette",
    category: "Layout & Navigation",
    title: "Command Palette (Cmd/Ctrl + K) & Keyboard Navigation",
    summary:
      "Provides a keyboard-first search launcher built on native <dialog>.showModal(), live filtering, arrow-key selection, and Escape dismissal.",
    searchKeywords: "command palette cmd k modal dialog keyboard focus trap",
    whenToUse:
      "Dashboards, developer docs, multi-view SaaS apps, and power-user action menus.",
    accessibility:
      "Native <dialog> traps focus and handles Escape automatically; use aria-selected on highlighted options.",
    references: [
      { label: "MDN: HTML <dialog> element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog" },
    ],
    code: {
      html: `<dialog class="atlas-dialog"><input class="cmd-input"><div class="cmd-list" role="listbox"></div></dialog>`,
      css: `.atlas-dialog::backdrop { background: rgba(12, 12, 18, 0.58); backdrop-filter: blur(6px); }`,
      js: `if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") dialog.showModal();`,
    },
    renderDemo(root, ctx) {
      const actions = [
        { label: "Jump to Rubber-Band Physics", shortcut: "G R", id: "rubber-band-overscroll" },
        { label: "Jump to 10-Style Aesthetic Matrix", shortcut: "G A", id: "aesthetic-modes-matrix" },
        { label: "Jump to Split Pane & Inline Edit", shortcut: "G S", id: "split-pane-inline-edit" },
        { label: "Switch Theme: Terminal CRT", shortcut: "T C", theme: "terminal-crt" },
        { label: "Switch Theme: Swiss International", shortcut: "T S", theme: "swiss-grid" },
      ];

      const dialog = el("dialog", "atlas-dialog");
      const head = el("div", "cmd-head");
      const input = el("input", "cmd-input");
      input.type = "text";
      input.placeholder = "Search commands or themes...";
      head.append(input, el("span", "kbd-chip", "ESC"));

      const list = el("div", "cmd-list");
      list.setAttribute("role", "listbox");
      dialog.append(head, list);

      let activeIdx = 0;

      function runItem(item) {
        dialog.close();
        if (item.id) ctx.navigateToPattern(item.id);
        if (item.theme) ctx.setTheme(item.theme);
      }

      function renderItems() {
        list.replaceChildren();
        const q = input.value.trim().toLowerCase();
        const matched = actions.filter((a) => a.label.toLowerCase().includes(q));
        if (activeIdx >= matched.length) activeIdx = 0;

        matched.forEach((item, idx) => {
          const row = el("button", "cmd-item");
          row.type = "button";
          row.setAttribute("role", "option");
          row.setAttribute("aria-selected", String(idx === activeIdx));
          row.append(el("span", "", item.label), el("span", "kbd-chip", item.shortcut));
          row.addEventListener("click", () => runItem(item));
          list.appendChild(row);
        });
        return matched;
      }

      input.addEventListener("input", () => { activeIdx = 0; renderItems(); });
      input.addEventListener("keydown", (e) => {
        const matched = renderItems();
        if (!matched.length) return;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          activeIdx = (activeIdx + 1) % matched.length;
          renderItems();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          activeIdx = (activeIdx - 1 + matched.length) % matched.length;
          renderItems();
        } else if (e.key === "Enter") {
          e.preventDefault();
          runItem(matched[activeIdx]);
        } else if (e.key === "Escape") {
          e.preventDefault();
          dialog.close();
        }
      });

      const trigger = el("button", "demo-btn", "Open Command Palette");
      trigger.type = "button";
      trigger.addEventListener("click", () => {
        input.value = "";
        activeIdx = 0;
        renderItems();
        dialog.showModal();
        input.focus();
      });

      const wrap = el("div", "demo-stack");
      wrap.append(trigger, el("p", "pattern-summary", "Supports live filtering, Up/Down arrow navigation, Enter execution, and Escape dismissal."), dialog);
      root.appendChild(wrap);
    },
  },
  {
    id: "toast-optimistic-ui",
    category: "Performance & State",
    title: "Stacked Toast Deck & Optimistic UI Rollback",
    summary:
      "Updates UI state instantaneously on user action (Optimistic UI) while displaying stacked notifications—and cleanly rolls back state if the simulated request fails.",
    searchKeywords: "toast notification optimistic ui rollback aria-live",
    whenToUse:
      "Bookmark/star toggles, status updates, and background mutation confirmations.",
    accessibility:
      "Render toast containers with aria-live=\"polite\" so screen readers announce non-blocking status changes.",
    references: [
      { label: "MDN: ARIA live regions", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions" },
    ],
    code: {
      html: `<div class="toast-deck" aria-live="polite"></div>`,
      css: `@keyframes toast-in { from { opacity: 0; transform: translateY(10px); } }`,
      js: `// Apply state immediately, then catch errors to restore previous state + show toast.`,
    },
    renderDemo(root) {
      let stars = 128;
      let starred = false;
      const wrap = el("div", "demo-stack");
      const deck = el("div", "toast-deck");
      deck.setAttribute("aria-live", "polite");

      function pushToast(msg, isError = false) {
        const card = el("div", isError ? "toast-card error" : "toast-card");
        card.appendChild(el("span", "", msg));
        const dismiss = el("button", "copy-btn", "Dismiss");
        dismiss.type = "button";
        dismiss.addEventListener("click", () => card.remove());
        card.appendChild(dismiss);
        deck.prepend(card);
        while (deck.children.length > 3) deck.lastElementChild.remove();
      }

      const starBtn = el("button", "demo-btn", `Star Release (${stars})`);
      starBtn.type = "button";
      const failBtn = el("button", "demo-btn secondary", "Simulate Failed Mutation (Rollback)");
      failBtn.type = "button";

      starBtn.addEventListener("click", () => {
        starred = !starred;
        stars += starred ? 1 : -1;
        starBtn.textContent = starred ? `Starred (${stars})` : `Star Release (${stars})`;
        pushToast(starred ? "Saved optimistically before server ACK." : "Removed star optimistically.");
      });

      failBtn.addEventListener("click", () => {
        const prevStarred = starred;
        const prevStars = stars;
        starred = true;
        stars += 1;
        starBtn.textContent = `Starred (${stars})`;
        pushToast("Optimistic update sent... waiting for server.");
        setTimeout(() => {
          starred = prevStarred;
          stars = prevStars;
          starBtn.textContent = starred ? `Starred (${stars})` : `Star Release (${stars})`;
          pushToast("Network 503 — rolled back to previous state.", true);
        }, 700);
      });

      const row = el("div", "demo-row");
      row.append(starBtn, failBtn);
      wrap.append(row, deck);
      root.appendChild(wrap);
    },
  },
  {
    id: "skeleton-blur-up",
    category: "Performance & State",
    title: "Skeleton Shimmer & Blur-Up Media Loading",
    summary:
      "Demonstrates perceived-performance placeholders: a shimmer skeleton preserving layout geometry (Zero-CLS) and a low-res blur-up stage snapping smoothly into crisp content.",
    searchKeywords: "skeleton shimmer blur-up zero cls perceived performance loading",
    whenToUse:
      "Async data feeds, media galleries, and slow-network progressive image hydration.",
    accessibility:
      "Set aria-busy=\"true\" on loading containers and suppress shimmer motion when Reduced Motion is active.",
    references: [
      { label: "web.dev: Cumulative Layout Shift (CLS)", url: "https://web.dev/articles/cls" },
    ],
    code: {
      html: `<div class="skeleton-bar"></div><div class="blurup-box blurred">Preview</div>`,
      css: `.skeleton-bar { animation: shimmer-sweep 1.5s infinite linear; }\n.blurup-box.blurred { filter: blur(14px); }`,
      js: `toggleBtn.addEventListener("click", () => box.classList.toggle("blurred"));`,
    },
    renderDemo(root) {
      let loading = true;
      const wrap = el("div", "demo-stack");
      const card = el("div", "skeleton-card");
      const toggle = el("button", "demo-btn secondary", "Switch to Loaded State");
      toggle.type = "button";

      function draw() {
        card.replaceChildren();
        card.setAttribute("aria-busy", String(loading));
        if (loading) {
          card.append(el("div", "blurup-box blurred", "Blur-up Preview"), el("div", "skeleton-bar"), el("div", "skeleton-bar short"));
          toggle.textContent = "Switch to Loaded State";
        } else {
          card.append(
            el("div", "blurup-box", "Sharp Loaded Media"),
            el("strong", "", "Cluster Telemetry Ready"),
            el("p", "pattern-summary", "Zero layout shift between skeleton placeholder and hydrated card.")
          );
          toggle.textContent = "Reset to Loading Shimmer";
        }
      }

      toggle.addEventListener("click", () => { loading = !loading; draw(); });
      draw();
      wrap.append(toggle, card);
      root.appendChild(wrap);
    },
  },
  {
    id: "marquee-scroll-snap",
    category: "Layout & Navigation",
    title: "Infinite Marquee Ticker & CSS Scroll-Snap Carousel",
    summary:
      "Combines a pure-CSS dual-track marquee with soft edge masking and a horizontal scroll-snap-type: x mandatory card deck.",
    searchKeywords: "marquee scroll-snap carousel mask-image edge fade",
    whenToUse:
      "Partner/capability logo ribbons, horizontal mobile card decks, and media strips.",
    accessibility:
      "Pause marquee animation on hover/focus and halt loop automatically under Reduced Motion.",
    references: [
      { label: "MDN: scroll-snap-type", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-snap-type" },
      { label: "MDN: mask-image", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image" },
    ],
    code: {
      html: `<div class="marquee-wrap"><div class="marquee-track">...</div></div>\n<div class="snap-carousel"><div class="snap-slide">...</div></div>`,
      css: `.marquee-wrap { mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }\n.snap-carousel { scroll-snap-type: x mandatory; }`,
      js: `// Zero JavaScript required.`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const marquee = el("div", "marquee-wrap");
      const track = el("div", "marquee-track");
      const items = ["Tokens", "Scroll-Snap", "View Transitions", "Spring Physics", "Anchor API", "ARIA"];
      [...items, ...items].forEach((txt) => track.appendChild(el("div", "mask-chip", txt)));
      marquee.appendChild(track);

      const snap = el("div", "snap-carousel");
      [
        ["Slide 01 — Edge Caching", "Horizontal scroll-snap locks each card cleanly to center."],
        ["Slide 02 — Zero-JS Slider", "Native touch inertia works smoothly on mobile viewports."],
        ["Slide 03 — Keyboard Scrollable", "Tab/arrow scrolling works natively inside overflow containers."],
      ].forEach(([h, p]) => {
        const s = el("div", "snap-slide");
        s.append(el("strong", "", h), el("p", "pattern-summary", p));
        snap.appendChild(s);
      });

      wrap.append(marquee, snap);
      root.appendChild(wrap);
    },
  },
  {
    id: "scroll-view-transitions",
    category: "Scroll & Web APIs",
    title: "Scroll-Linked Hairline, Sticky Track & View Transitions API",
    summary:
      "Demonstrates scroll-progress tracking paired with sticky story pins, plus native document.startViewTransition() DOM state morphing with graceful fallback.",
    searchKeywords: "scroll driven animation sticky scrollytelling view transitions api",
    whenToUse:
      "Interactive release notes, scrollytelling sections, and smooth list-to-detail transitions.",
    accessibility:
      "Feature-detect document.startViewTransition before calling and honor Reduced Motion overrides.",
    references: [
      { label: "MDN: View Transitions API", url: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API" },
      { label: "MDN: Scroll-Driven Animations", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations" },
    ],
    code: {
      html: `<div class="scroll-box"><div class="scroll-hairline"></div>...</div>`,
      css: `.scroll-hairline { transform-origin: left center; transform: scaleX(var(--scroll-ratio, 0)); }`,
      js: `if (document.startViewTransition) document.startViewTransition(update); else update();`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const box = el("div", "scroll-box");
      const header = el("div", "scroll-box-header", "Scroll inside to scrub progress (0%)");
      const line = el("div", "scroll-hairline");
      const filler = el("div", "scroll-filler");
      const stageWrap = el("div", "sticky-stage-wrap");
      const left = el("div", "demo-stack");
      for (let i = 1; i <= 5; i++) {
        left.appendChild(el("div", "mask-chip", `Milestone 0${i}: Scroll checkpoint`));
      }
      const sticky = el("div", "sticky-card");
      sticky.append(el("strong", "", "Pinned Sticky Stage"), el("p", "pattern-summary", "Remains anchored while left steps scroll."));
      stageWrap.append(left, sticky);
      filler.appendChild(stageWrap);
      box.append(header, line, filler);
      box.addEventListener("scroll", () => {
        const max = box.scrollHeight - box.clientHeight;
        const ratio = max > 0 ? box.scrollTop / max : 0;
        box.style.setProperty("--scroll-ratio", ratio.toFixed(3));
        header.textContent = `Scroll inside to scrub progress (${Math.round(ratio * 100)}%)`;
      });

      let compact = false;
      const vtCard = el("div", "spec-card");
      const vtText = el("p", "", "View Transitions state: Expanded Card");
      const vtBtn = el("button", "demo-btn secondary", "Trigger View Transition");
      vtBtn.type = "button";
      vtBtn.addEventListener("click", () => {
        const apply = () => {
          compact = !compact;
          vtText.textContent = compact
            ? "View Transitions state: Compact Summary (morphed)"
            : "View Transitions state: Expanded Card";
        };
        if (document.startViewTransition && document.documentElement.dataset.motion !== "reduced") {
          document.startViewTransition(apply);
        } else {
          apply();
        }
      });
      vtCard.append(vtText, vtBtn);

      wrap.append(box, vtCard);
      root.appendChild(wrap);
    },
  },
  {
    id: "glass-mask-tilt",
    category: "Surfaces & 3D",
    title: "Glassmorphism & Pointer-Tracking 3D Perspective Tilt",
    summary:
      "Combines backdrop-filter: saturate(165%) blur(22px) frosted overlays with pointer-tracked 3D perspective tilt disabled automatically on touch devices.",
    searchKeywords: "glassmorphism backdrop-filter 3d perspective tilt",
    whenToUse:
      "Hardware/device showcases, media player overlays, and floating HUD panels.",
    accessibility:
      "Wrap hover-tilt styles in @media (hover: hover) and (pointer: fine) and suppress transforms in Reduced Motion.",
    references: [
      { label: "MDN: backdrop-filter", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter" },
      { label: "MDN: perspective", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/perspective" },
    ],
    code: {
      html: `<div class="glass-stage"><div class="glass-panel">Frosted HUD</div></div>`,
      css: `.glass-panel { backdrop-filter: saturate(165%) blur(22px); background: rgba(255, 255, 255, 0.12); }`,
      js: `// Update --look-x and --look-y in pointermove.`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const glass = el("div", "glass-stage");
      glass.append(el("div", "glass-orb-one"), el("div", "glass-orb-two"));
      const panel = el("div", "glass-panel");
      panel.append(
        el("strong", "", "Frosted Specular Glass"),
        el("p", "", "Uses backdrop-filter: saturate(165%) blur(22px) over ambient color orbs.")
      );
      glass.appendChild(panel);

      const stage = el("div", "tilt-stage");
      const card = el("div", "tilt-card");
      card.append(
        el("strong", "", "3D Perspective Card"),
        el("p", "", "Move your pointer across this surface to preview perspective tilt.")
      );
      stage.appendChild(card);
      stage.addEventListener("pointermove", (e) => {
        if (document.documentElement.dataset.motion === "reduced") return;
        const r = stage.getBoundingClientRect();
        card.style.setProperty("--look-x", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        card.style.setProperty("--look-y", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
      stage.addEventListener("pointerleave", () => {
        card.style.setProperty("--look-x", "0");
        card.style.setProperty("--look-y", "0");
      });

      wrap.append(glass, stage);
      root.appendChild(wrap);
    },
  },
  {
    id: "fluid-type-disclosure",
    category: "Typography & Controls",
    title: "Fluid clamp() Type, Segmented Controls & Progressive Disclosure",
    summary:
      "Pairs viewport-fluid clamp() display headlines and kinetic gradient text with accessible segmented controls (role=\"tablist\") and progressive disclosure rows.",
    searchKeywords: "fluid typography clamp kinetic text segmented control progressive disclosure accordion",
    whenToUse:
      "Hero typography, billing cadence toggles, and collapsible technical FAQs.",
    accessibility:
      "Use role=\"tablist\" / aria-selected for segmented controls and aria-expanded + hidden on disclosure panels.",
    references: [
      { label: "MDN: CSS clamp()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/clamp" },
      { label: "ARIA Disclosure Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/" },
    ],
    code: {
      html: `<h2 class="fluid-hero-title">Ship resilient <span class="gradient-focus">interfaces.</span></h2>`,
      css: `.fluid-hero-title { font-size: clamp(1.9rem, 4.6vw, 3.3rem); letter-spacing: -0.055em; }`,
      js: `btn.setAttribute("aria-expanded", String(!expanded)); panel.hidden = expanded;`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const h = el("h2", "fluid-hero-title", "Ship resilient ");
      h.appendChild(el("span", "gradient-focus", "interfaces."));

      const seg = el("div", "segmented-control");
      seg.setAttribute("role", "tablist");
      const priceNote = el("p", "pattern-summary", "Annual billing selected — save 20% across team seats.");
      const modes = [
        ["Monthly", "Monthly billing selected — flexible seat scaling anytime."],
        ["Annual", "Annual billing selected — save 20% across team seats."],
      ];
      const segBtns = [];
      modes.forEach(([label, msg], idx) => {
        const b = el("button", "seg-btn", label);
        b.type = "button";
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", String(idx === 1));
        b.addEventListener("click", () => {
          segBtns.forEach((x) => x.setAttribute("aria-selected", "false"));
          b.setAttribute("aria-selected", "true");
          priceNote.textContent = msg;
        });
        segBtns.push(b);
        seg.appendChild(b);
      });

      const faqList = el("div");
      [
        ["Why use clamp() instead of fixed media-query breakpoints?", "It eliminates sudden font-size jumps between tablet and desktop widths."],
        ["When should I reach for Progressive Disclosure?", "Whenever secondary configuration or edge details would clutter the primary workflow."],
      ].forEach(([q, a], idx) => {
        const item = el("div", "faq-item");
        const btn = el("button", "faq-trigger");
        btn.type = "button";
        const icon = el("span", "", idx === 0 ? "-" : "+");
        btn.setAttribute("aria-expanded", String(idx === 0));
        btn.append(el("span", "", q), icon);
        const panel = el("div", "faq-panel", a);
        panel.hidden = idx !== 0;
        btn.addEventListener("click", () => {
          const open = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", String(!open));
          panel.hidden = open;
          icon.textContent = open ? "+" : "-";
        });
        item.append(btn, panel);
        faqList.appendChild(item);
      });

      wrap.append(h, seg, priceNote, faqList);
      root.appendChild(wrap);
    },
  },
];

window.UIAtlas = window.UIAtlas || {};
window.UIAtlas.PATTERNS = PATTERNS;
})();
