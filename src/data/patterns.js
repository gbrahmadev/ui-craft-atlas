/**
 * Original UI Engineering & Motion Cookbook catalog.
 * Every demo renderer constructs DOM safely without innerHTML.
 */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

const GLOSSARY_ENTRIES = [
  { term: "Rubber-Band Overscroll", group: "Physics & Motion", target: "rubber-band-overscroll", desc: "Elastic exponential resistance past scroll boundaries with spring snap-back on release." },
  { term: "CSS linear() Spring Easing", group: "Physics & Motion", target: "magnetic-spring-cta", desc: "Multi-point CSS easing approximating real spring overshoot without JS animation loops." },
  { term: "Magnetic CTA Pull", group: "Physics & Motion", target: "magnetic-spring-cta", desc: "Subtle cursor-tracking translation on buttons/cards that settles back via spring easing." },
  { term: "View Transitions API", group: "Scroll & Web APIs", target: "scroll-view-transitions", desc: "Browser-native DOM state morphing via document.startViewTransition() snapshots." },
  { term: "Scroll-Driven Animations", group: "Scroll & Web APIs", target: "scroll-view-transitions", desc: "CSS animation-timeline: scroll() / view() tying keyframes to scroll progress instead of time." },
  { term: "Sticky Scrollytelling Track", group: "Scroll & Web APIs", target: "scroll-view-transitions", desc: "Pinned visual stage paired with scrolling narrative steps." },
  { term: "Bento Grid", group: "Layout & Navigation", target: "bento-spotlight-grid", desc: "Asymmetric multi-span grid layout packing heterogeneous feature cards cleanly." },
  { term: "Cursor Spotlight Hover", group: "Layout & Navigation", target: "bento-spotlight-grid", desc: "Pointer-tracked radial gradient glow highlighting cards under the cursor." },
  { term: "Command Palette (Cmd+K)", group: "Layout & Navigation", target: "command-palette", desc: "Keyboard-first modal launcher with live fuzzy filtering and arrow-key navigation." },
  { term: "Infinite Marquee Ticker", group: "Layout & Navigation", target: "marquee-scroll-snap", desc: "Seamless duplicated-track horizontal loop with edge masking and hover pause." },
  { term: "CSS Scroll-Snap Carousel", group: "Layout & Navigation", target: "marquee-scroll-snap", desc: "Native scroll-snap-type carousel locking cards cleanly without heavy JS sliders." },
  { term: "Stacked Toast Deck", group: "Perceived Performance", target: "toast-optimistic-ui", desc: "Animated notification stack supporting non-blocking feedback and undo/rollback." },
  { term: "Optimistic UI", group: "Perceived Performance", target: "toast-optimistic-ui", desc: "Immediate state update before server confirmation, with clean rollback on failure." },
  { term: "Skeleton Shimmer", group: "Perceived Performance", target: "skeleton-blur-up", desc: "Placeholder layout geometry swept by a CSS gradient to signal active loading." },
  { term: "Blur-Up Image Placeholder", group: "Perceived Performance", target: "skeleton-blur-up", desc: "Low-res blurred preview transitioning smoothly into full-resolution media." },
  { term: "Glassmorphism", group: "Surfaces & Aesthetics", target: "glass-mask-tilt", desc: "Translucent backdrop-filter blur + saturation paired with crisp specular borders." },
  { term: "Soft-Edge CSS Masking", group: "Surfaces & Aesthetics", target: "marquee-scroll-snap", desc: "Linear-gradient mask-image fading overflowing edges cleanly into any background." },
  { term: "Pointer 3D Perspective Tilt", group: "Surfaces & Aesthetics", target: "glass-mask-tilt", desc: "CSS perspective + rotateX/Y variables gated to hover-capable fine pointers." },
  { term: "Neo-Brutalism", group: "Surfaces & Aesthetics", target: "aesthetic-modes-matrix", desc: "High-contrast fills, thick solid borders, and sharp zero-blur offset shadows." },
  { term: "Claymorphism", group: "Surfaces & Aesthetics", target: "aesthetic-modes-matrix", desc: "Softly inflated rounded surfaces using dual inner highlight and outer drop shadows." },
  { term: "Tinted Elevation Shadows", group: "Surfaces & Aesthetics", target: "aesthetic-modes-matrix", desc: "Hue-matched translucent shadows replacing muddy pure-black drop shadows." },
  { term: "Fluid clamp() Typography", group: "Typography & Controls", target: "fluid-type-disclosure", desc: "Viewport-interpolated font sizing with tight display tracking and gradient clipping." },
  { term: "Progressive Disclosure", group: "Typography & Controls", target: "fluid-type-disclosure", desc: "Deferring secondary detail behind accessible aria-expanded disclosures and tabs." },
];

export const PATTERNS = [
  {
    id: "ui-glossary",
    category: "Encyclopedia",
    title: "UI & Motion Terminology Glossary",
    summary:
      "A searchable directory of modern interaction patterns, CSS/Web API capabilities, visual aesthetics, and perceived-performance terms—with direct links to live cookbook recipes.",
    whenToUse:
      "Use as a starting checklist during product design or frontend architecture reviews to pick the right interaction model.",
    accessibility:
      "Every pattern below links to accessibility guardrails (prefers-reduced-motion, keyboard navigation, and contrast).",
    references: [
      { label: "MDN: CSS & Web APIs", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { label: "W3C ARIA Authoring Practices", url: "https://www.w3.org/WAI/ARIA/apg/" },
    ],
    code: {
      html: `<!-- Use the category filter pills to jump to any live recipe -->`,
      css: `.glossary-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 12px;\n}`,
      js: `// Filter entries by category or keyword and route directly to pattern ID.`,
    },
    renderDemo(root, ctx) {
      const wrap = el("div", "demo-stack");
      const groups = ["All", ...new Set(GLOSSARY_ENTRIES.map((g) => g.group))];
      let selectedGroup = "All";

      const controls = el("div", "glossary-controls");
      const grid = el("div", "glossary-grid");

      function drawGrid() {
        grid.replaceChildren();
        const items =
          selectedGroup === "All"
            ? GLOSSARY_ENTRIES
            : GLOSSARY_ENTRIES.filter((g) => g.group === selectedGroup);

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
      wrap.append(controls, grid);
      root.appendChild(wrap);
    },
  },
  {
    id: "rubber-band-overscroll",
    category: "Physics & Motion",
    title: "Rubber-Band Overscroll & Elastic Pull Physics",
    summary:
      "Applies exponential damping as a user drags past a boundary—giving tactile elastic resistance—and snaps back cleanly using a CSS linear() spring curve on release.",
    whenToUse:
      "Pull-to-refresh mobile feeds, bottom-sheet drawers, swipe-to-dismiss cards, and boundary feedback.",
    accessibility:
      "Ensure triggered actions (like refresh) also have a standard button fallback for keyboard/switch users, and snap immediately under Reduced Motion.",
    references: [
      { label: "MDN: overscroll-behavior", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior" },
      { label: "MDN: Pointer Events", url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events" },
    ],
    code: {
      html: `<div class="elastic-viewport">\n  <div class="elastic-backdrop-hint">Release to refresh feed</div>\n  <div class="elastic-sheet">Drag downward to feel elastic resistance</div>\n</div>`,
      css: `.elastic-sheet {\n  transform: translateY(var(--pull-y, 0px));\n}\n.elastic-sheet.snapping {\n  transition: transform 520ms var(--ease-spring);\n}`,
      js: `const maxPull = 110;\n// Asymptotic rubber-band damping formula:\nconst damped = maxPull * (1 - Math.exp(-Math.max(0, rawDelta) / maxPull));\nsheet.style.setProperty("--pull-y", \`\${damped.toFixed(1)}px\`);`,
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
    id: "bento-spotlight-grid",
    category: "Layout & Navigation",
    title: "Bento Grid & Cursor Spotlight Illumination",
    summary:
      "Packs heterogeneous feature cards into an asymmetric multi-span CSS Grid while tracking cursor coordinates into --spot-x / --spot-y radial spotlight gradients.",
    whenToUse:
      "Product feature overviews, telemetry dashboards, and developer-tool landing pages.",
    accessibility:
      "Keep spotlight gradients purely decorative (::before with pointer-events: none) so text contrast stays legible in every theme.",
    references: [
      { label: "MDN: CSS Grid Layout", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout" },
      { label: "MDN: radial-gradient()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient" },
    ],
    code: {
      html: `<div class="bento-grid">\n  <article class="bento-card wide">Edge Compute</article>\n  <article class="bento-card">Zero Config</article>\n</div>`,
      css: `.bento-card::before {\n  content: "";\n  background: radial-gradient(220px circle at var(--spot-x) var(--spot-y), color-mix(in srgb, var(--accent) 20%, transparent), transparent 70%);\n}`,
      js: `card.addEventListener("pointermove", (e) => {\n  const r = card.getBoundingClientRect();\n  card.style.setProperty("--spot-x", \`\${e.clientX - r.left}px\`);\n  card.style.setProperty("--spot-y", \`\${e.clientY - r.top}px\`);\n});`,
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
    id: "magnetic-spring-cta",
    category: "Physics & Motion",
    title: "Magnetic CTA Pull & CSS linear() Spring Easing",
    summary:
      "Attracts primary action buttons gently toward the hovering cursor and compares modern CSS linear() overshoot spring physics against standard cubic-bezier easing.",
    whenToUse:
      "High-priority hero CTAs, tactile dock icons, and physical toggle comparisons.",
    accessibility:
      "Keep magnetic displacement subtle (<= 10px) so pointer targets never dodge the click; disable movement under Reduced Motion.",
    references: [
      { label: "MDN: linear() easing function", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function#linear()_function" },
    ],
    code: {
      html: `<button class="demo-btn magnetic-btn">Deploy Preview</button>`,
      css: `--ease-spring: linear(0, 0.009, 0.035 2.1%, 0.723 12.9%, 1.077 23.6%, 1.116 30.8%, 1);\n.magnetic-btn {\n  transform: translate(var(--mag-x, 0px), var(--mag-y, 0px));\n  transition: transform 360ms var(--ease-spring);\n}`,
      js: `btn.addEventListener("pointermove", (e) => {\n  const r = btn.getBoundingClientRect();\n  btn.style.setProperty("--mag-x", \`\${((e.clientX - (r.left + r.width / 2)) * 0.22).toFixed(1)}px\`);\n  btn.style.setProperty("--mag-y", \`\${((e.clientY - (r.top + r.height / 2)) * 0.28).toFixed(1)}px\`);\n});`,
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
    id: "command-palette",
    category: "Layout & Navigation",
    title: "Command Palette (Cmd/Ctrl + K) & Keyboard Navigation",
    summary:
      "Provides a keyboard-first search launcher built on native <dialog>.showModal(), live filtering, arrow-key selection, and Escape dismissal.",
    whenToUse:
      "Dashboards, developer docs, multi-view SaaS apps, and power-user action menus.",
    accessibility:
      "Native <dialog> traps focus and handles Escape automatically; use aria-selected on highlighted options and keyboard Up/Down/Enter handlers.",
    references: [
      { label: "MDN: HTML <dialog> element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog" },
    ],
    code: {
      html: `<dialog class="atlas-dialog">\n  <div class="cmd-head"><input class="cmd-input" placeholder="Type a command..."></div>\n  <div class="cmd-list" role="listbox"></div>\n</dialog>`,
      css: `.atlas-dialog::backdrop {\n  background: rgba(12, 12, 18, 0.58);\n  backdrop-filter: blur(6px);\n}`,
      js: `window.addEventListener("keydown", (e) => {\n  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {\n    e.preventDefault();\n    dialog.showModal();\n  }\n});`,
    },
    renderDemo(root, ctx) {
      const actions = [
        { label: "Jump to Rubber-Band Physics", shortcut: "G R", id: "rubber-band-overscroll" },
        { label: "Jump to Bento Spotlight Grid", shortcut: "G B", id: "bento-spotlight-grid" },
        { label: "Jump to Stacked Toast & Optimistic UI", shortcut: "G T", id: "toast-optimistic-ui" },
        { label: "Toggle Dark Contrast Theme", shortcut: "T D", theme: "dark-contrast" },
        { label: "Toggle Neo-Brutalist Theme", shortcut: "T N", theme: "neo-brutalist" },
      ];

      const dialog = el("dialog", "atlas-dialog");
      const head = el("div", "cmd-head");
      const input = el("input", "cmd-input");
      input.type = "search";
      input.placeholder = "Search commands or themes...";
      const escHint = el("span", "kbd-chip", "ESC");
      head.append(input, escHint);

      const list = el("div", "cmd-list");
      list.setAttribute("role", "listbox");
      dialog.append(head, list);

      let activeIdx = 0;

      function runItem(item) {
        dialog.close();
        if (item.id) ctx.navigateToPattern(item.id);
        if (item.theme) {
          document.documentElement.dataset.theme = item.theme;
          document.querySelectorAll("[data-theme-btn]").forEach((b) =>
            b.setAttribute("aria-pressed", String(b.dataset.themeBtn === item.theme))
          );
        }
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

      input.addEventListener("input", () => {
        activeIdx = 0;
        renderItems();
      });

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
        }
      });

      const trigger = el("button", "demo-btn", "Open Command Palette (Cmd / Ctrl + K)");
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
    category: "Perceived Performance",
    title: "Stacked Toast Deck & Optimistic UI Rollback",
    summary:
      "Updates UI state instantaneously on user action (Optimistic UI) while displaying stacked notifications—and cleanly rolls back state if the simulated request fails.",
    whenToUse:
      "Bookmark/star toggles, status updates, and background mutation confirmations.",
    accessibility:
      "Render toast containers with aria-live=\"polite\" so screen readers announce non-blocking status changes.",
    references: [
      { label: "MDN: ARIA live regions", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions" },
    ],
    code: {
      html: `<div class="toast-deck" aria-live="polite"></div>`,
      css: `@keyframes toast-in {\n  from { opacity: 0; transform: translateY(10px) scale(0.96); }\n  to { opacity: 1; transform: translateY(0) scale(1); }\n}`,
      js: `const prev = starred;\nsetStarred(!prev); // optimistic update\ntry { await fakeRequest(); } catch {\n  setStarred(prev); // clean rollback\n}`,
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
    category: "Perceived Performance",
    title: "Skeleton Shimmer & Blur-Up Media Loading",
    summary:
      "Demonstrates perceived-performance placeholders: a shimmer skeleton preserving layout geometry and a low-res blur-up stage snapping smoothly into crisp content.",
    whenToUse:
      "Async data feeds, media galleries, and slow-network progressive image hydration.",
    accessibility:
      "Set aria-busy=\"true\" on loading containers and suppress shimmer motion when Reduced Motion is active.",
    references: [
      { label: "web.dev: Cumulative Layout Shift (CLS)", url: "https://web.dev/articles/cls" },
    ],
    code: {
      html: `<div class="skeleton-bar"></div>\n<div class="blurup-box blurred">Preview</div>`,
      css: `.skeleton-bar {\n  background: linear-gradient(90deg, var(--bg-subtle) 25%, var(--border) 50%, var(--bg-subtle) 75%);\n  background-size: 200% 100%;\n  animation: shimmer-sweep 1.5s infinite linear;\n}\n.blurup-box.blurred { filter: blur(14px); }`,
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
          const blur = el("div", "blurup-box blurred", "Blur-up Preview");
          card.append(blur, el("div", "skeleton-bar"), el("div", "skeleton-bar short"));
          toggle.textContent = "Switch to Loaded State";
        } else {
          const sharp = el("div", "blurup-box", "Sharp Loaded Media");
          card.append(
            sharp,
            el("strong", "", "Cluster Telemetry Ready"),
            el("p", "pattern-summary", "Zero layout shift between skeleton placeholder and hydrated card.")
          );
          toggle.textContent = "Reset to Loading Shimmer";
        }
      }

      toggle.addEventListener("click", () => {
        loading = !loading;
        draw();
      });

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
      css: `.marquee-wrap { mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }\n.snap-carousel { scroll-snap-type: x mandatory; }\n.snap-slide { scroll-snap-align: center; }`,
      js: `// Zero JavaScript required for infinite marquee or scroll-snap.`,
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
      css: `.scroll-hairline {\n  transform-origin: left center;\n  transform: scaleX(var(--scroll-ratio, 0));\n}`,
      js: `const update = () => box.classList.toggle("swapped");\nif (document.startViewTransition) document.startViewTransition(update); else update();`,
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
    category: "Surfaces & Aesthetics",
    title: "Glassmorphism & Pointer-Tracking 3D Perspective Tilt",
    summary:
      "Combines backdrop-filter: saturate(165%) blur(22px) frosted overlays with pointer-tracked 3D perspective tilt disabled automatically on touch devices.",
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
      css: `.glass-panel {\n  backdrop-filter: saturate(165%) blur(22px);\n  background: rgba(255, 255, 255, 0.12);\n}\n.tilt-card { transform: rotateX(calc(var(--look-y, 0) * -10deg)) rotateY(calc(var(--look-x, 0) * 12deg)); }`,
      js: `// Update --look-x and --look-y in pointermove (see source).`,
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
    id: "aesthetic-modes-matrix",
    category: "Surfaces & Aesthetics",
    title: "Aesthetic Modes: Neo-Brutalism, Claymorphism & Tinted Shadows",
    summary:
      "Compares three distinct visual surface languages side-by-side—hard-edged Neo-Brutalist offsets, soft inflated Claymorphic depth, and hue-tinted elevation shadows.",
    whenToUse:
      "Choose an aesthetic system intentionally to match product tone (developer/editorial vs. playful/consumer).",
    accessibility:
      "Maintain strong text-to-surface contrast regardless of shadow style and avoid low-contrast pastel text on pastel backgrounds.",
    references: [
      { label: "WCAG Contrast Minimum", url: "https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html" },
    ],
    code: {
      html: `<div class="card-brutal">Neo-Brutalist</div>\n<div class="card-clay">Claymorphic</div>\n<div class="card-tinted">Tinted Elevation</div>`,
      css: `.card-brutal { border: 2px solid #111; box-shadow: 4px 4px 0 #111; }\n.card-clay { box-shadow: 10px 10px 20px rgba(99,102,241,.2), inset -5px -5px 10px rgba(99,102,241,.14), inset 5px 5px 10px #fff; }`,
      js: `// Switch the top Theme toolbar to apply Neo-Brutal or Clay across the whole docs shell.`,
    },
    renderDemo(root) {
      const grid = el("div", "aesthetic-grid");
      const b = el("div", "card-brutal");
      b.append(el("strong", "", "Neo-Brutalism"), el("p", "", "2px ink border + 4px zero-blur hard shadow."));

      const c = el("div", "card-clay");
      c.append(el("strong", "", "Claymorphism"), el("p", "", "Outer drop + dual inner shadows for inflated 3D depth."));

      const t = el("div", "card-tinted");
      t.append(el("strong", "", "Tinted Elevation"), el("p", "", "Hue-matched translucent shadow for crisp modern SaaS cards."));

      grid.append(b, c, t);
      root.appendChild(grid);
    },
  },
  {
    id: "fluid-type-disclosure",
    category: "Typography & Controls",
    title: "Fluid clamp() Type, Segmented Controls & Progressive Disclosure",
    summary:
      "Pairs viewport-fluid clamp() display headlines and gradient text with accessible segmented controls (role=\"tablist\") and progressive disclosure rows.",
    whenToUse:
      "Hero typography, billing cadence toggles (Monthly/Annual), and collapsible technical FAQs.",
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
