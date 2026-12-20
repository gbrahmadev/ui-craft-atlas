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

const GLOSSARY_ENTRIES = (window.UIAtlas && window.UIAtlas.GLOSSARY_ENTRIES) || [];

const PATTERNS = [
  {
    id: "ui-glossary",
    category: "Encyclopedia",
    title: "Complete UI Engineering & Motion Encyclopedia (132 Terms)",
    summary:
      "Searchable knowledge base of 132 UI aesthetics, components, buttons, cards, sliders, options, animations, layout systems, forms, enterprise tables, Web APIs, and accessibility guardrails—including CSS primitives and common pitfalls.",
    searchKeywords: "glossary encyclopedia terminology buttons cards animations sliders options drawers combobox radio cards split button",
    primitives: ["132 Terms", "11 Domains", "Pitfalls & CSS Primitives"],
    pitfalls: "Treating visual patterns purely as decoration without checking keyboard navigation, contrast ratios, and reduced-motion fallbacks.",
    whenToUse:
      "Use as a design-system reference when scoping new features, reviewing UI PRs, or aligning terminology across product and frontend teams.",
    accessibility:
      "Every card documents its core primitives, common pitfall, and links directly to a live, accessible recipe.",
    references: [
      { label: "MDN: CSS & Web APIs", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { label: "W3C ARIA Authoring Practices", url: "https://www.w3.org/WAI/ARIA/apg/" },
    ],
    code: {
      html: `<!-- Filterable 102-term UI encyclopedia rendered safely via DOM APIs -->`,
      css: `.glossary-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 12px;\n}`,
      js: `// Filter entries by category or keyword and jump directly to the live interactive recipe.`,
    },
    renderDemo(root, ctx) {
      const wrap = el("div", "demo-stack");
      const groups = ["All", ...new Set(GLOSSARY_ENTRIES.map((g) => g.group))];
      let selectedGroup = "All";
      let termQuery = "";

      const filterInput = el("input", "inline-input");
      filterInput.type = "text";
      filterInput.placeholder = "Filter 132 terms by name, CSS primitive, or pitfall...";
      filterInput.setAttribute("aria-label", "Filter glossary terms");

      const controls = el("div", "glossary-controls");
      const countLine = el("p", "pattern-summary", "");
      const grid = el("div", "glossary-grid");

      function drawGrid() {
        grid.replaceChildren();
        const q = termQuery.trim().toLowerCase();
        const items = GLOSSARY_ENTRIES.filter((g) => {
          const groupMatch = selectedGroup === "All" || g.group === selectedGroup;
          if (!groupMatch) return false;
          if (!q) return true;
          return (
            g.term.toLowerCase().includes(q) ||
            g.desc.toLowerCase().includes(q) ||
            (g.primitives && g.primitives.toLowerCase().includes(q)) ||
            (g.pitfall && g.pitfall.toLowerCase().includes(q))
          );
        });

        countLine.textContent = `Showing ${items.length} of ${GLOSSARY_ENTRIES.length} documented terms across ${groups.length - 1} domains.`;

        for (const item of items) {
          const card = el("article", "glossary-card");
          const top = el("div");
          top.append(
            el("span", "glossary-tag", item.group),
            el("h3", "", item.term),
            el("p", "", item.desc)
          );
          if (item.primitives) {
            top.appendChild(el("div", "glossary-primitives", `Primitives: ${item.primitives}`));
          }
          if (item.pitfall) {
            top.appendChild(el("p", "glossary-pitfall", `Pitfall: ${item.pitfall}`));
          }
          const openBtn = el("button", "demo-btn secondary", "Open Live Recipe");
          openBtn.type = "button";
          openBtn.addEventListener("click", () => ctx.navigateToPattern(item.target));
          card.append(top, openBtn);
          grid.appendChild(card);
        }
      }

      filterInput.addEventListener("input", () => {
        termQuery = filterInput.value;
        drawGrid();
      });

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
      wrap.append(filterInput, controls, countLine, grid);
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
  {
    id: "contrast-token-lab",
    category: "Aesthetics & Themes",
    title: "WCAG Color Contrast Calculator & Semantic Token Lab",
    summary:
      "Computes live WCAG 2.1 relative luminance and contrast ratios between any foreground/background pair (1:1 to 21:1), flagging AA Normal (4.5:1), AA Large/UI (3:1), and AAA (7:1) thresholds.",
    searchKeywords: "wcag contrast ratio relative luminance color tokens aa aaa accessibility dark mode",
    primitives: ["Relative Luminance", "color-mix()", "color-scheme: dark", "WCAG 2.1 AA/AAA"],
    pitfalls: "Checking contrast only in Light Mode and leaving Dark Mode secondary buttons or disabled badges illegible.",
    whenToUse:
      "Validating theme palettes, button foreground/background pairs, and brand accent colors before shipping.",
    accessibility:
      "Never rely on low-contrast muted text for essential labels; target >= 4.5:1 for normal text and >= 3:1 for UI boundaries.",
    references: [
      { label: "W3C WCAG Relative Luminance", url: "https://www.w3.org/TR/WCAG21/#dfn-relative-luminance" },
      { label: "MDN: color-mix()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix" },
    ],
    code: {
      html: `<div class="contrast-preview">Sample contrast preview</div>`,
      css: `html[data-theme="dark-contrast"] {\n  color-scheme: dark;\n  --accent-fg: #ffffff;\n}`,
      js: `const lum = (hex) => { /* linearize sRGB -> 0.2126*R + 0.7152*G + 0.0722*B */ };\nconst ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);`,
    },
    renderDemo(root) {
      function luminance(hex) {
        const clean = hex.replace("#", "");
        const num = parseInt(clean, 16);
        const channels = [(num >> 16) & 255, (num >> 8) & 255, num & 255].map((c) => {
          const s = c / 255;
          return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
      }

      let fg = "#f8fafc";
      let bg = "#1e293b";

      const wrap = el("div", "demo-stack");
      const controls = el("div", "demo-row");
      const fgPick = el("input");
      fgPick.type = "color";
      fgPick.value = fg;
      fgPick.setAttribute("aria-label", "Foreground color");
      const bgPick = el("input");
      bgPick.type = "color";
      bgPick.value = bg;
      bgPick.setAttribute("aria-label", "Background color");
      const swapBtn = el("button", "demo-btn secondary", "Swap Colors");
      swapBtn.type = "button";

      const preview = el("div", "contrast-preview");
      const ratioReadout = el("strong", "", "");
      const sampleText = el("p", "", "Body copy at 16px and interactive UI controls must clear 4.5:1 (AA) for clear legibility.");
      const badges = el("div", "contrast-badges");
      preview.append(ratioReadout, sampleText, badges);

      function update() {
        const l1 = luminance(fg);
        const l2 = luminance(bg);
        const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        preview.style.backgroundColor = bg;
        preview.style.color = fg;
        ratioReadout.textContent = `Contrast Ratio: ${ratio.toFixed(2)}:1 (${fg} on ${bg})`;
        badges.replaceChildren();
        [
          ["AA Large / UI (>= 3:1)", ratio >= 3],
          ["AA Normal Text (>= 4.5:1)", ratio >= 4.5],
          ["AAA Enhanced (>= 7:1)", ratio >= 7],
        ].forEach(([label, ok]) => {
          badges.appendChild(el("span", `status-badge ${ok ? "pass" : "fail"}`, `${ok ? "PASS" : "FAIL"} · ${label}`));
        });
      }

      fgPick.addEventListener("input", () => { fg = fgPick.value; update(); });
      bgPick.addEventListener("input", () => { bg = bgPick.value; update(); });
      swapBtn.addEventListener("click", () => {
        [fg, bg] = [bg, fg];
        fgPick.value = fg;
        bgPick.value = bg;
        update();
      });

      controls.append(el("span", "", "Text:"), fgPick, el("span", "", "Background:"), bgPick, swapBtn);
      update();
      wrap.append(controls, preview);
      root.appendChild(wrap);
    },
  },
  {
    id: "container-queries-lab",
    category: "Layout & Responsive",
    title: "CSS @container Queries & Intrinsic Component Reflow",
    summary:
      "Demonstrates true component-level responsiveness using container-type: inline-size—drag the width slider to watch a card morph from stacked to horizontal without any viewport media queries.",
    searchKeywords: "container queries @container inline-size responsive component layout",
    primitives: ["container-type: inline-size", "@container (min-width: 420px)"],
    pitfalls: "Using viewport @media queries for reusable cards placed inside narrow sidebars AND wide main columns.",
    whenToUse:
      "Dashboard widgets, sidebar-to-grid cards, and design-system components embedded in unpredictable parent containers.",
    accessibility:
      "Ensure layout reflow preserves logical DOM reading order regardless of container width.",
    references: [
      { label: "MDN: CSS Container Queries", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries" },
    ],
    code: {
      html: `<div class="cq-shell"><article class="cq-card"><div class="cq-thumb"></div><div>...</div></article></div>`,
      css: `.cq-shell { container-type: inline-size; }\n@container (min-width: 420px) {\n  .cq-card { grid-template-columns: 140px minmax(0, 1fr); }\n}`,
      js: `slider.addEventListener("input", () => { shell.style.maxWidth = \`\${slider.value}px\`; });`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const row = el("div", "demo-row");
      const slider = el("input");
      slider.type = "range";
      slider.min = "260";
      slider.max = "640";
      slider.value = "520";
      slider.setAttribute("aria-label", "Container width in pixels");
      const label = el("strong", "", "Container width: 520px (horizontal >= 420px)");

      const shell = el("div", "cq-shell");
      shell.style.maxWidth = "520px";
      const card = el("article", "cq-card");
      const body = el("div");
      body.append(
        el("strong", "", "Adaptive @container Card"),
        el("p", "pattern-summary", "Stacks vertically below 420px container width and switches to two-column above 420px.")
      );
      card.append(el("div", "cq-thumb"), body);
      shell.appendChild(card);

      slider.addEventListener("input", () => {
        const px = Number(slider.value);
        shell.style.maxWidth = `${px}px`;
        label.textContent = `Container width: ${px}px (${px >= 420 ? "horizontal >= 420px" : "stacked < 420px"})`;
      });

      row.append(label, slider);
      wrap.append(row, shell);
      root.appendChild(wrap);
    },
  },
  {
    id: "enterprise-data-table",
    category: "Data & Enterprise UX",
    title: "Sortable, Filterable Data Table (Density, Sticky Header & Bulk Select)",
    summary:
      "Showcases enterprise table engineering: sticky header, sortable columns with aria-sort, tabular-nums alignment, Compact/Comfortable density toggle, and bulk row selection.",
    searchKeywords: "data table sorting filtering sticky header density compact comfortable tabular-nums bulk selection",
    primitives: ["aria-sort", "position: sticky", "font-variant-numeric: tabular-nums", "data-density"],
    pitfalls: "Using clickable <div> rows without table semantics or omitting tabular-nums on numeric columns.",
    whenToUse:
      "Admin consoles, billing logs, deployment tables, and analytics directories.",
    accessibility:
      "Keep real <table>/<thead>/<th> markup with scope=\"col\" and aria-sort attributes on active columns.",
    references: [
      { label: "ARIA Grid & Table Patterns", url: "https://www.w3.org/WAI/ARIA/apg/patterns/table/" },
      { label: "MDN: font-variant-numeric", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric" },
    ],
    code: {
      html: `<table class="atlas-table" data-density="comfortable">...</table>`,
      css: `.atlas-table { font-variant-numeric: tabular-nums; }\n.atlas-table thead th { position: sticky; top: 0; }`,
      js: `rows.sort((a, b) => asc ? a[key] - b[key] : b[key] - a[key]);`,
    },
    renderDemo(root) {
      const initial = [
        { id: "svc-edge", region: "us-east", p95: 18, uptime: 99.98 },
        { id: "svc-auth", region: "eu-west", p95: 42, uptime: 99.95 },
        { id: "svc-media", region: "ap-south", p95: 29, uptime: 99.99 },
        { id: "svc-jobs", region: "us-west", p95: 64, uptime: 99.91 },
        { id: "svc-search", region: "eu-central", p95: 24, uptime: 99.97 },
      ];
      let sortKey = "p95";
      let asc = true;
      let query = "";
      let compact = false;
      const selected = new Set();

      const wrap = el("div", "demo-stack");
      const toolbar = el("div", "demo-row");
      const search = el("input", "inline-input");
      search.type = "text";
      search.placeholder = "Filter services or region...";
      search.style.maxWidth = "220px";
      const densityBtn = el("button", "demo-btn secondary", "Density: Comfortable");
      densityBtn.type = "button";
      const bulkStatus = el("small", "", "0 selected");

      const scroller = el("div", "table-scroll");
      const table = el("table", "atlas-table");
      table.dataset.density = "comfortable";
      scroller.appendChild(table);

      function render() {
        table.replaceChildren();
        table.dataset.density = compact ? "compact" : "comfortable";
        bulkStatus.textContent = `${selected.size} selected`;

        const thead = el("thead");
        const headRow = el("tr");
        headRow.appendChild(el("th", "", "Sel"));

        [
          ["id", "Service"],
          ["region", "Region"],
          ["p95", "P95 (ms)"],
          ["uptime", "Uptime (%)"],
        ].forEach(([key, title]) => {
          const th = el("th");
          th.setAttribute("scope", "col");
          if (sortKey === key) th.setAttribute("aria-sort", asc ? "ascending" : "descending");
          const btn = el("button", "sort-btn", `${title}${sortKey === key ? (asc ? " ▲" : " ▼") : ""}`);
          btn.type = "button";
          btn.addEventListener("click", () => {
            if (sortKey === key) asc = !asc;
            else { sortKey = key; asc = true; }
            render();
          });
          th.appendChild(btn);
          headRow.appendChild(th);
        });
        thead.appendChild(headRow);

        const tbody = el("tbody");
        const q = query.trim().toLowerCase();
        const rows = initial
          .filter((r) => !q || r.id.includes(q) || r.region.includes(q))
          .slice()
          .sort((a, b) => {
            const av = a[sortKey];
            const bv = b[sortKey];
            return typeof av === "number" ? (asc ? av - bv : bv - av) : (asc ? av.localeCompare(bv) : bv.localeCompare(av));
          });

        for (const r of rows) {
          const tr = el("tr");
          const tdChk = el("td");
          const chk = el("input");
          chk.type = "checkbox";
          chk.checked = selected.has(r.id);
          chk.setAttribute("aria-label", `Select ${r.id}`);
          chk.addEventListener("change", () => {
            if (chk.checked) selected.add(r.id);
            else selected.delete(r.id);
            bulkStatus.textContent = `${selected.size} selected`;
          });
          tdChk.appendChild(chk);
          tr.append(tdChk, el("td", "", r.id), el("td", "", r.region), el("td", "", `${r.p95}`), el("td", "", `${r.uptime.toFixed(2)}%`));
          tbody.appendChild(tr);
        }

        table.append(thead, tbody);
      }

      search.addEventListener("input", () => { query = search.value; render(); });
      densityBtn.addEventListener("click", () => {
        compact = !compact;
        densityBtn.textContent = compact ? "Density: Compact" : "Density: Comfortable";
        render();
      });

      toolbar.append(search, densityBtn, bulkStatus);
      render();
      wrap.append(toolbar, scroller);
      root.appendChild(wrap);
    },
  },
  {
    id: "multistep-form-otp",
    category: "Forms & Validation",
    title: "Multi-Step Form Wizard, Blur Validation & 6-Digit OTP Input",
    summary:
      "Combines a stateful 3-step stepper, blur-time validation (aria-invalid + aria-describedby), accessible password visibility toggle, and paste-friendly 6-box numeric OTP entry.",
    searchKeywords: "multi-step wizard form validation aria-invalid password toggle otp one-time-code",
    primitives: ["aria-invalid", "aria-describedby", "inputmode=\"numeric\"", "autocomplete=\"one-time-code\""],
    pitfalls: "Showing angry red errors on the first keystroke or blocking pasted 6-digit OTP codes.",
    whenToUse:
      "Account onboarding, checkout flows, and multi-stage verification wizards.",
    accessibility:
      "Preserve entered values when navigating back, link error descriptions with aria-describedby, and never block paste.",
    references: [
      { label: "web.dev: SMS OTP Form Best Practices", url: "https://web.dev/articles/sms-otp-form" },
    ],
    code: {
      html: `<input aria-invalid="true" aria-describedby="email-err" />\n<input class="otp-box" inputmode="numeric" maxlength="1" autocomplete="one-time-code" />`,
      css: `.step-pill.active { background: var(--accent-soft); border-color: var(--accent); }`,
      js: `otpInput.addEventListener("paste", (e) => { /* distribute 6 digits across inputs */ });`,
    },
    renderDemo(root) {
      let step = 1;
      let email = "";
      let password = "";
      let showPwd = false;
      let otp = ["", "", "", "", "", ""];

      const wrap = el("div", "demo-stack");
      const stepper = el("div", "stepper-bar");
      const stage = el("div", "spec-card");

      function draw() {
        stepper.replaceChildren();
        ["1. Email", "2. Password", "3. Verify OTP"].forEach((lbl, idx) => {
          stepper.appendChild(el("div", `step-pill ${step === idx + 1 ? "active" : ""}`, lbl));
        });

        stage.replaceChildren();
        if (step === 1) {
          const inp = el("input", "inline-input");
          inp.type = "email";
          inp.value = email;
          inp.placeholder = "engineer@company.com";
          const err = el("p", "field-error", "");
          err.id = "wizard-email-err";
          const next = el("button", "demo-btn", "Continue");
          next.type = "button";

          const validate = () => {
            const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
            inp.setAttribute("aria-invalid", String(!valid));
            inp.setAttribute("aria-describedby", err.id);
            err.textContent = valid ? "" : "Enter a valid work or personal email address.";
            return valid;
          };
          inp.addEventListener("blur", validate);
          inp.addEventListener("input", () => {
            email = inp.value;
            if (err.textContent) validate();
          });
          next.addEventListener("click", () => {
            if (validate()) { step = 2; draw(); }
          });
          stage.append(el("strong", "", "Step 1 — Validate on Blur, Clear Live on Input"), inp, err, next);
        } else if (step === 2) {
          const row = el("div", "demo-row");
          const pwd = el("input", "inline-input");
          pwd.type = showPwd ? "text" : "password";
          pwd.value = password;
          pwd.placeholder = "Min 8 characters";
          pwd.style.flex = "1";
          const toggle = el("button", "demo-btn secondary", showPwd ? "Hide" : "Show");
          toggle.type = "button";
          toggle.setAttribute("aria-pressed", String(showPwd));
          toggle.addEventListener("click", () => { showPwd = !showPwd; draw(); });
          pwd.addEventListener("input", () => { password = pwd.value; });

          const navRow = el("div", "demo-row");
          const back = el("button", "demo-btn secondary", "Back");
          back.type = "button";
          back.addEventListener("click", () => { step = 1; draw(); });
          const next = el("button", "demo-btn", "Continue to OTP");
          next.type = "button";
          next.addEventListener("click", () => { step = 3; draw(); });

          row.append(pwd, toggle);
          navRow.append(back, next);
          stage.append(el("strong", "", "Step 2 — Accessible Password Visibility Toggle"), row, navRow);
        } else {
          const otpRow = el("div", "otp-row");
          const note = el("p", "pattern-summary", "Type or paste a 6-digit code (try pasting 482910).");
          const boxes = [];
          otp.forEach((digit, idx) => {
            const box = el("input", "otp-box");
            box.type = "text";
            box.inputMode = "numeric";
            box.maxLength = 1;
            box.value = digit;
            box.setAttribute("aria-label", `OTP digit ${idx + 1}`);
            box.addEventListener("input", () => {
              const val = box.value.replace(/\D/g, "").slice(0, 1);
              box.value = val;
              otp[idx] = val;
              if (val && boxes[idx + 1]) boxes[idx + 1].focus();
              if (otp.every(Boolean)) note.textContent = `Complete code entered: ${otp.join("")}`;
            });
            box.addEventListener("paste", (e) => {
              const pasted = (e.clipboardData?.getData("text") || "").replace(/\D/g, "").slice(0, 6);
              if (!pasted) return;
              e.preventDefault();
              pasted.split("").forEach((ch, i) => {
                otp[i] = ch;
                if (boxes[i]) boxes[i].value = ch;
              });
              note.textContent = `Pasted code: ${otp.join("")}`;
            });
            boxes.push(box);
            otpRow.appendChild(box);
          });
          const back = el("button", "demo-btn secondary", "Back (Preserves State)");
          back.type = "button";
          back.addEventListener("click", () => { step = 2; draw(); });
          stage.append(el("strong", "", "Step 3 — Paste-Friendly 6-Digit OTP"), otpRow, note, back);
        }
      }

      draw();
      wrap.append(stepper, stage);
      root.appendChild(wrap);
    },
  },
  {
    id: "file-dropzone-progress",
    category: "Forms & Validation",
    title: "File Dropzone, Client Validation & Determinate Progress",
    summary:
      "Pairs drag-and-drop highlight feedback with a keyboard-accessible file picker, extension/size checks, and an animated determinate progress bar.",
    searchKeywords: "file upload dropzone dragover progress bar validation",
    primitives: ["<input type=\"file\">", "dragover / drop", "role=\"progressbar\""],
    pitfalls: "Blocking keyboard access by hiding the underlying file input with display: none without triggering it cleanly.",
    whenToUse:
      "Document uploaders, avatar pickers, and CSV/asset import workflows.",
    accessibility:
      "Include an explicit Browse button and expose progress via role=\"progressbar\" + aria-valuenow.",
    references: [
      { label: "MDN: Using files from web applications", url: "https://developer.mozilla.org/en-US/docs/Web/API/File_API/Using_files_from_web_applications" },
    ],
    code: {
      html: `<div class="dropzone"><input type="file" hidden /><div class="progress-track"><div class="progress-fill"></div></div></div>`,
      css: `.dropzone.active { border-color: var(--accent); background: var(--accent-soft); }`,
      js: `dropzone.addEventListener("drop", (e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); });`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const zone = el("div", "dropzone");
      const fileInput = el("input");
      fileInput.type = "file";
      fileInput.hidden = true;
      const browseBtn = el("button", "demo-btn", "Choose File or Simulate Upload");
      browseBtn.type = "button";
      const status = el("p", "pattern-summary", "Drop any file here or click above to simulate a 2MB upload check.");
      const track = el("div", "progress-track");
      track.setAttribute("role", "progressbar");
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-valuenow", "0");
      const fill = el("div", "progress-fill");
      fill.style.width = "0%";
      track.appendChild(fill);

      function simulateUpload(name) {
        let pct = 0;
        status.textContent = `Uploading "${name}"...`;
        const timer = setInterval(() => {
          pct = Math.min(100, pct + 20);
          fill.style.width = `${pct}%`;
          track.setAttribute("aria-valuenow", String(pct));
          if (pct >= 100) {
            clearInterval(timer);
            status.textContent = `Uploaded "${name}" (100% — verified).`;
          }
        }, 120);
      }

      browseBtn.addEventListener("click", () => simulateUpload("design-tokens-v2.json"));
      fileInput.addEventListener("change", () => {
        if (fileInput.files?.[0]) simulateUpload(fileInput.files[0].name);
      });
      zone.addEventListener("dragover", (e) => { e.preventDefault(); zone.classList.add("active"); });
      zone.addEventListener("dragleave", () => zone.classList.remove("active"));
      zone.addEventListener("drop", (e) => {
        e.preventDefault();
        zone.classList.remove("active");
        const f = e.dataTransfer?.files?.[0];
        simulateUpload(f ? f.name : "dropped-asset.png");
      });

      zone.append(fileInput, browseBtn, status, track);
      wrap.appendChild(zone);
      root.appendChild(wrap);
    },
  },
  {
    id: "popover-tooltip-ux",
    category: "Modern Web APIs",
    title: "Native HTML Popover API & Hover-Intent Tooltip",
    summary:
      "Demonstrates the native top-layer popover=\"auto\" attribute (automatic click-outside and Escape light-dismiss) alongside a keyboard-accessible delayed tooltip.",
    searchKeywords: "popover api top layer light dismiss tooltip hover intent",
    primitives: ["popover=\"auto\"", "popovertarget", ":popover-open", "focus-visible tooltip"],
    pitfalls: "Placing interactive links inside hover-only tooltips or escalating z-index: 99999 hacks.",
    whenToUse:
      "Filter menus, quick info callouts, and non-modal contextual pickers.",
    accessibility:
      "Tooltips must open on keyboard :focus-visible as well as hover, and never trap critical actions inside hover-only bubbles.",
    references: [
      { label: "MDN: Popover API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Popover_API" },
    ],
    code: {
      html: `<button popovertarget="info-pop">Toggle Native Popover</button>\n<div id="info-pop" popover="auto" class="atlas-popover">Light-dismiss enabled!</div>`,
      css: `.atlas-popover { box-shadow: var(--shadow-float); }`,
      js: `// Native popover="auto" handles click-outside & Escape with zero JavaScript.`,
    },
    renderDemo(root) {
      const row = el("div", "demo-row");

      const popBtn = el("button", "demo-btn", "Toggle Native Popover");
      popBtn.type = "button";
      popBtn.setAttribute("popovertarget", "atlas-demo-popover");
      const pop = el("div", "atlas-popover");
      pop.id = "atlas-demo-popover";
      pop.setAttribute("popover", "auto");
      pop.append(
        el("strong", "", "Native Top-Layer Popover"),
        el("p", "pattern-summary", "Click anywhere outside or press Escape to light-dismiss with zero z-index hacks.")
      );

      const tipWrap = el("div", "tooltip-wrap");
      const tipBtn = el("button", "demo-btn secondary", "Hover or Focus for Delayed Tooltip");
      tipBtn.type = "button";
      const bubble = el("span", "tooltip-bubble", "200ms hover-intent delay avoids flicker");
      bubble.setAttribute("role", "tooltip");
      bubble.hidden = true;
      let timer = null;
      const show = () => {
        clearTimeout(timer);
        timer = setTimeout(() => { bubble.hidden = false; }, 180);
      };
      const hide = () => {
        clearTimeout(timer);
        bubble.hidden = true;
      };
      tipBtn.addEventListener("pointerenter", show);
      tipBtn.addEventListener("pointerleave", hide);
      tipBtn.addEventListener("focus", () => { bubble.hidden = false; });
      tipBtn.addEventListener("blur", hide);
      tipWrap.append(tipBtn, bubble);

      row.append(popBtn, pop, tipWrap);
      root.appendChild(row);
    },
  },
  {
    id: "navigation-patterns",
    category: "Navigation & IA",
    title: "Breadcrumbs, Skip-to-Content & Mobile Bottom Tab Bar",
    summary:
      "Illustrates hierarchical breadcrumb navigation, accessible skip-link patterns, and a thumb-zone 4-tab mobile navigation bar with unread count badge hygiene.",
    searchKeywords: "breadcrumbs skip link bottom tab bar mobile navigation notification badge",
    primitives: ["aria-label=\"Breadcrumb\"", "aria-current=\"page\"", "env(safe-area-inset-bottom)"],
    pitfalls: "Putting >5 icons in a mobile bottom bar or omitting text labels on unfamiliar icons.",
    whenToUse:
      "Multi-level workspaces (breadcrumbs) and mobile-first web apps (bottom tab bars).",
    accessibility:
      "Mark the current breadcrumb and active tab with aria-current=\"page\".",
    references: [
      { label: "ARIA Breadcrumb Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/" },
    ],
    code: {
      html: `<nav aria-label="Breadcrumb"><ol class="breadcrumb-list">...</ol></nav>\n<nav class="bottom-bar-mock" aria-label="Mobile tabs">...</nav>`,
      css: `.bottom-bar-mock { padding-bottom: max(6px, env(safe-area-inset-bottom)); }`,
      js: `tab.addEventListener("click", () => tab.setAttribute("aria-current", "page"));`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const crumbs = ["Workspace", "Projects", "Design System", "Tokens"];
      let activeCrumb = crumbs.length - 1;

      const bcNav = el("nav");
      bcNav.setAttribute("aria-label", "Breadcrumb");
      const ol = el("ol", "breadcrumb-list");
      crumbs.forEach((c, idx) => {
        const li = el("li");
        const b = el("button", "copy-btn", c);
        b.type = "button";
        if (idx === activeCrumb) b.setAttribute("aria-current", "page");
        ol.appendChild(li);
        li.appendChild(b);
        if (idx < crumbs.length - 1) ol.appendChild(el("span", "", "/"));
      });
      bcNav.appendChild(ol);

      let activeTab = "Overview";
      const tabBar = el("nav", "bottom-bar-mock");
      tabBar.setAttribute("aria-label", "Mobile bottom navigation preview");
      const note = el("p", "pattern-summary", "Active tab: Overview");
      ["Overview", "Activity (3)", "Explore", "Settings"].forEach((lbl) => {
        const b = el("button", "bottom-tab-btn", lbl);
        b.type = "button";
        if (lbl === activeTab) b.setAttribute("aria-current", "page");
        b.addEventListener("click", () => {
          activeTab = lbl;
          note.textContent = `Active tab: ${lbl}`;
          Array.from(tabBar.children).forEach((x) => {
            if (x === b) x.setAttribute("aria-current", "page");
            else x.removeAttribute("aria-current");
          });
        });
        tabBar.appendChild(b);
      });

      wrap.append(bcNav, tabBar, note);
      root.appendChild(wrap);
    },
  },
  {
    id: "kpi-sparklines-measures",
    category: "Data & Enterprise UX",
    title: "KPI Delta Cards, Inline SVG Sparklines & Activity Heatmap",
    summary:
      "Displays scannable executive KPI cards with tabular-nums, non-color-only ▲/▼ delta labels, lightweight inline SVG sparklines, and a 5-step activity heatmap matrix.",
    searchKeywords: "kpi sparkline svg heatmap tabular-nums delta analytics dashboard",
    primitives: ["<svg> polyline", "tabular-nums", "semantic +/- arrows", "color-mix() scale"],
    pitfalls: "Communicating metric up/down deltas by green/red color alone without +/- or directional symbols.",
    whenToUse:
      "Analytics dashboards, billing overviews, and DevOps health summary strips.",
    accessibility:
      "Add descriptive aria-labels on heatmap cells and pair color with text symbols (+ / - / ▲ / ▼).",
    references: [
      { label: "MDN: SVG <polyline>", url: "https://developer.mozilla.org/en-US/docs/Web/SVG/Element/polyline" },
    ],
    code: {
      html: `<svg viewBox="0 0 120 32"><polyline points="0,24 30,18 60,20 90,8 120,4" /></svg>`,
      css: `.kpi-card { font-variant-numeric: tabular-nums; }`,
      js: `// Map activity counts 0..4 to discrete data-level attributes.`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const kpis = el("div", "kpi-grid");

      [
        ["P95 Latency", "24.8 ms", "▼ -12.4% faster", true, "0,8 24,12 48,14 72,18 96,22 120,26"],
        ["Weekly Active Teams", "1,482", "▲ +18.2% growth", true, "0,26 24,22 48,20 72,13 96,9 120,4"],
        ["Error Rate", "0.14%", "▲ +0.03% spike", false, "0,24 24,23 48,25 72,22 96,19 120,14"],
      ].forEach(([label, val, delta, good, pts]) => {
        const card = el("div", "kpi-card");
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 120 30");
        svg.setAttribute("height", "30");
        svg.setAttribute("aria-hidden", "true");
        const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        poly.setAttribute("fill", "none");
        poly.setAttribute("stroke", good ? "var(--success)" : "var(--danger)");
        poly.setAttribute("stroke-width", "2.5");
        poly.setAttribute("stroke-linecap", "round");
        poly.setAttribute("points", pts);
        svg.appendChild(poly);

        const d = el("small", "", delta);
        d.style.color = good ? "var(--success)" : "var(--danger)";
        d.style.fontWeight = "700";
        card.append(el("small", "", label), el("div", "kpi-val", val), d, svg);
        kpis.appendChild(card);
      });

      const heatmap = el("div", "heatmap-grid");
      const levels = [0, 1, 2, 4, 3, 1, 0, 2, 3, 4, 2, 1, 3, 4, 1, 2, 0, 3, 4, 2, 1, 0, 2, 3, 4, 4, 2, 1];
      levels.forEach((lvl, idx) => {
        const cell = el("div", "heat-cell");
        cell.dataset.level = String(lvl);
        cell.title = `Day ${idx + 1}: level ${lvl}`;
        heatmap.appendChild(cell);
      });

      wrap.append(kpis, el("small", "", "28-Day Activity Heatmap (5 luminance levels)"), heatmap);
      root.appendChild(wrap);
    },
  },
  {
    id: "text-clamping-measure",
    category: "Typography & Controls",
    title: "Text Clamping (line-clamp) & Optimal Reading Measure (65ch)",
    summary:
      "Demonstrates single-line ellipsis truncation, multi-line -webkit-line-clamp card summaries, and 65ch optimal prose measure with an interactive expand toggle.",
    searchKeywords: "line-clamp ellipsis truncation 65ch reading measure typography",
    primitives: ["text-overflow: ellipsis", "-webkit-line-clamp: 3", "max-width: 65ch"],
    pitfalls: "Truncating critical filenames or error messages without offering an expand toggle or full readout.",
    whenToUse:
      "Card summaries, article previews, long URLs/IDs, and documentation body copy.",
    accessibility:
      "Always allow users to reveal truncated content via an accessible toggle button.",
    references: [
      { label: "MDN: -webkit-line-clamp", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-line-clamp" },
    ],
    code: {
      html: `<p class="clamp-multi">Long summary...</p>`,
      css: `.clamp-multi { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }\n.measure-prose { max-width: 65ch; line-height: 1.68; }`,
      js: `btn.addEventListener("click", () => p.classList.toggle("clamp-multi"));`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      let mode = "clamp3";
      const modes = [
        ["single", "1-Line Ellipsis"],
        ["clamp3", "3-Line Clamp"],
        ["measure", "65ch Optimal Measure"],
      ];

      const row = el("div", "demo-row");
      const sample = el(
        "p",
        "clamp-multi",
        "Well-crafted typography balances crisp hierarchy with comfortable line lengths. Capping prose blocks near 65 characters prevents eye fatigue on wide monitors, while controlled multi-line clamping keeps dense card grids rhythmically aligned without hiding content permanently from keyboard or screen-reader users."
      );

      function apply() {
        sample.className = mode === "single" ? "clamp-single" : mode === "clamp3" ? "clamp-multi" : "measure-prose";
      }

      modes.forEach(([id, lbl]) => {
        const b = el("button", "mode-pill", lbl);
        b.type = "button";
        b.setAttribute("aria-pressed", String(id === mode));
        b.addEventListener("click", () => {
          mode = id;
          Array.from(row.children).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          apply();
        });
        row.appendChild(b);
      });

      apply();
      wrap.append(row, sample);
      root.appendChild(wrap);
    },
  },
  {
    id: "buttons-actions-kit",
    category: "Buttons & Actions",
    title: "Buttons, Split Actions, Spinners, Switches & Copy Morph",
    summary:
      "Complete action-control showcase: Primary, Secondary, Soft, Ghost, Destructive, Icon-Only, Split Action Dropdown, Loading Spinner Button (aria-busy), Copy-to-Clipboard Morph, Switch (role=\"switch\"), and Star Rating.",
    searchKeywords: "buttons primary secondary ghost destructive split button spinner loading switch copy morph icon button rating",
    primitives: ["role=\"switch\"", "aria-busy", "split-btn-group", "aria-label"],
    pitfalls: "Rendering multiple Primary CTAs side-by-side or shrinking button width when swapping text for a loading spinner.",
    whenToUse:
      "Standardizing interactive actions, toolbars, settings toggles, and async submission controls.",
    accessibility:
      "Provide aria-label on icon-only buttons, aria-checked on role=\"switch\", and aria-busy=\"true\" while loading.",
    references: [
      { label: "ARIA Switch Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/switch/" },
      { label: "ARIA Menu Button Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/" },
    ],
    code: {
      html: `<button class="demo-btn">Primary</button>\n<button role="switch" aria-checked="false" class="switch-btn">...</button>`,
      css: `.split-btn-main { border-top-right-radius: 0; border-bottom-right-radius: 0; }\n.switch-btn[aria-checked="true"] .switch-thumb { transform: translateX(20px); }`,
      js: `sw.addEventListener("click", () => sw.setAttribute("aria-checked", String(next)));`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const status = el("p", "pattern-summary", "Interact with any button variant, split menu, spinner, switch, or rating.");

      // Row 1: Button Variants
      const variants = el("div", "demo-row");
      const pBtn = el("button", "demo-btn", "Primary CTA");
      pBtn.type = "button";
      const sBtn = el("button", "demo-btn secondary", "Secondary");
      sBtn.type = "button";
      const softBtn = el("button", "demo-btn btn-soft", "Soft Tinted");
      softBtn.type = "button";
      const gBtn = el("button", "demo-btn btn-ghost", "Ghost");
      gBtn.type = "button";
      const dBtn = el("button", "demo-btn btn-danger", "Destructive");
      dBtn.type = "button";
      const iconBtn = el("button", "demo-btn secondary btn-icon", "+");
      iconBtn.type = "button";
      iconBtn.setAttribute("aria-label", "Add new item");
      [pBtn, sBtn, softBtn, gBtn, dBtn, iconBtn].forEach((b) => {
        b.addEventListener("click", () => { status.textContent = `Clicked: ${b.getAttribute("aria-label") || b.textContent}`; });
      });
      variants.append(pBtn, sBtn, softBtn, gBtn, dBtn, iconBtn);

      // Row 2: Split Action, Loading Spinner, Copy Morph
      const interactiveRow = el("div", "demo-row");
      const splitWrap = el("div", "split-btn-group");
      const splitMain = el("button", "demo-btn split-btn-main", "Deploy");
      splitMain.type = "button";
      const splitCaret = el("button", "demo-btn split-btn-caret", "▾");
      splitCaret.type = "button";
      splitCaret.setAttribute("aria-expanded", "false");
      splitCaret.setAttribute("aria-label", "More deploy options");
      const splitMenu = el("div", "menu-surface");
      splitMenu.hidden = true;
      ["Deploy to Staging", "Schedule Release", "Dry-Run Preview"].forEach((opt) => {
        const mi = el("button", "menu-item", opt);
        mi.type = "button";
        mi.addEventListener("click", () => {
          splitMenu.hidden = true;
          splitCaret.setAttribute("aria-expanded", "false");
          status.textContent = `Split action selected: ${opt}`;
        });
        splitMenu.appendChild(mi);
      });
      splitMain.addEventListener("click", () => { status.textContent = "Executed primary split action: Deploy"; });
      splitCaret.addEventListener("click", () => {
        const open = splitMenu.hidden;
        splitMenu.hidden = !open;
        splitCaret.setAttribute("aria-expanded", String(open));
      });
      splitWrap.append(splitMain, splitCaret, splitMenu);

      const loadBtn = el("button", "demo-btn secondary", "Run Verification");
      loadBtn.type = "button";
      loadBtn.addEventListener("click", () => {
        loadBtn.disabled = true;
        loadBtn.setAttribute("aria-busy", "true");
        loadBtn.replaceChildren(el("span", "spinner-dot"), document.createTextNode("Verifying..."));
        setTimeout(() => {
          loadBtn.disabled = false;
          loadBtn.removeAttribute("aria-busy");
          loadBtn.textContent = "Run Verification";
          status.textContent = "Verification complete (spinner unlocked).";
        }, 1000);
      });

      const copyBtn = el("button", "demo-btn secondary", "Copy Snippet");
      copyBtn.type = "button";
      copyBtn.addEventListener("click", () => {
        copyBtn.textContent = "✓ Copied";
        status.textContent = "Copied token snippet to clipboard.";
        setTimeout(() => { copyBtn.textContent = "Copy Snippet"; }, 1200);
      });
      interactiveRow.append(splitWrap, loadBtn, copyBtn);

      // Row 3: Switch + Rating Stars
      const controlsRow = el("div", "demo-row");
      const sw = el("button", "switch-btn");
      sw.type = "button";
      sw.setAttribute("role", "switch");
      sw.setAttribute("aria-checked", "true");
      const track = el("span", "switch-track");
      track.appendChild(el("span", "switch-thumb"));
      const swLabel = el("span", "", "Auto-Save: On");
      sw.append(track, swLabel);
      sw.addEventListener("click", () => {
        const next = sw.getAttribute("aria-checked") !== "true";
        sw.setAttribute("aria-checked", String(next));
        swLabel.textContent = `Auto-Save: ${next ? "On" : "Off"}`;
      });

      let rating = 4;
      const starGroup = el("div", "demo-row");
      starGroup.setAttribute("role", "radiogroup");
      starGroup.setAttribute("aria-label", "Rate pattern");
      function drawStars() {
        starGroup.replaceChildren();
        for (let i = 1; i <= 5; i++) {
          const st = el("button", "copy-btn", i <= rating ? "★" : "☆");
          st.type = "button";
          st.setAttribute("role", "radio");
          st.setAttribute("aria-checked", String(i === rating));
          st.setAttribute("aria-label", `${i} stars`);
          st.addEventListener("click", () => {
            rating = i;
            drawStars();
            status.textContent = `Rated ${i}/5 stars.`;
          });
          starGroup.appendChild(st);
        }
      }
      drawStars();
      controlsRow.append(sw, starGroup);

      wrap.append(variants, interactiveRow, controlsRow, status);
      root.appendChild(wrap);
    },
  },
  {
    id: "cards-badges-avatars",
    category: "Cards & Surfaces",
    title: "Cards, Pricing Tiers, Avatar Stacks, Badges & Callouts",
    summary:
      "Demonstrates Media Cards with scrim overlays, Featured Pricing Tier cards, overlapping Avatar Presence Stacks, pulsing Status Pills, and persistent Callout Banners.",
    searchKeywords: "cards pricing card media overlay badge avatar stack presence status dot callout banner alert",
    primitives: ["aspect-ratio", "gradient scrim", "negative margin stack", "@keyframes ping"],
    pitfalls: "Placing white text over bright imagery without a dark scrim or relying on status dots without text labels.",
    whenToUse:
      "SaaS pricing matrices, team collaboration bars, content feeds, and contextual warning banners.",
    accessibility:
      "Pair status dot colors with explicit text labels (Live, Beta) and supply meaningful alt/labels for avatar stacks.",
    references: [
      { label: "MDN: CSS aspect-ratio", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio" },
    ],
    code: {
      html: `<div class="avatar-stack"><span class="avatar-chip">AB</span><span class="avatar-chip">+4</span></div>`,
      css: `.avatar-chip { margin-left: -8px; border: 2px solid var(--bg-elevated); }\n.status-dot::after { animation: ping-wave 1.8s ease-out infinite; }`,
      js: `// Pure HTML + CSS layout components.`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const statusRow = el("div", "demo-row");
      const pill = el("span", "status-pill");
      pill.append(el("span", "status-dot"), el("span", "", "Edge Cluster Operational"));
      const beta = el("span", "pattern-category", "v2.4 · 99+ Events");
      const avatars = el("div", "avatar-stack");
      ["AL", "BK", "CM", "+4"].forEach((init) => avatars.appendChild(el("span", "avatar-chip", init)));
      statusRow.append(pill, beta, avatars);

      const grid = el("div", "cards-showcase-grid");
      const media = el("article", "media-card");
      const hero = el("div", "media-hero");
      hero.append(el("strong", "", "Media Overlay Card"), el("span", "status-pill", "Featured"));
      const mediaBody = el("div", "split-col");
      mediaBody.append(el("strong", "", "Scrim Contrast Protection"), el("p", "pattern-summary", "Bottom dark scrim keeps overlay titles legible across any image."));
      media.append(hero, mediaBody);

      const pricing = el("article", "pricing-card");
      pricing.append(
        el("span", "pattern-category", "Most Popular"),
        el("strong", "", "Pro Workspace — $29/mo"),
        el("p", "pattern-summary", "Unlimited collaborators, custom domains, and audit logs."),
        el("button", "demo-btn", "Choose Pro")
      );
      grid.append(media, pricing);

      const callout = el("div", "callout-banner");
      callout.append(el("strong", "", "Persistent Callout Alert: "), el("span", "", "Use inline callouts for important warnings that should not auto-dismiss like toasts."));

      wrap.append(statusRow, grid, callout);
      root.appendChild(wrap);
    },
  },
  {
    id: "animations-effects-gallery",
    category: "Physics & Motion",
    title: "Animations & Visual Effects Gallery (Flip, Shake, Glow, Typewriter)",
    summary:
      "Interactive playground of essential UI animations: 3D Card Flip (rotateY 180deg), Error Shake feedback, Gradient Border Glow, Floating Levitation, and Stepped Typewriter Caret.",
    searchKeywords: "animations effects flip card shake error gradient border shimmer glow typewriter caret levitate",
    primitives: ["rotateY(180deg)", "backface-visibility: hidden", "@keyframes shake", "steps() caret"],
    pitfalls: "Leaving hidden back-face buttons focusable or running heavy infinite glow animations on low-power devices.",
    whenToUse:
      "Flashcards/details reveal (flip), invalid input alerts (shake), AI/Pro highlights (gradient border), and streaming previews.",
    accessibility:
      "All effects automatically yield when Motion: Reduced is toggled or prefers-reduced-motion: reduce is active.",
    references: [
      { label: "MDN: backface-visibility", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/backface-visibility" },
      { label: "MDN: @keyframes", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes" },
    ],
    code: {
      html: `<div class="flip-scene"><button class="flip-card-inner">...</button></div>`,
      css: `.flip-card-inner.flipped { transform: rotateY(180deg); }\n.flip-face { backface-visibility: hidden; }`,
      js: `card.classList.toggle("flipped");`,
    },
    renderDemo(root) {
      const grid = el("div", "fx-grid");

      // 1. 3D Card Flip
      const t1 = el("div", "fx-tile");
      const scene = el("div", "flip-scene");
      const flipBtn = el("button", "flip-card-inner");
      flipBtn.type = "button";
      const front = el("div", "flip-face", "Front — Click to Flip");
      const back = el("div", "flip-face back", "Back — Secret Spec Revealed!");
      flipBtn.append(front, back);
      flipBtn.addEventListener("click", () => flipBtn.classList.toggle("flipped"));
      scene.appendChild(flipBtn);
      t1.append(el("strong", "", "3D Card Flip"), scene);

      // 2. Error Shake
      const t2 = el("div", "fx-tile");
      const shakeBtn = el("button", "demo-btn secondary", "Trigger Error Shake");
      shakeBtn.type = "button";
      shakeBtn.addEventListener("click", () => {
        t2.classList.remove("is-shaking");
        void t2.offsetWidth;
        t2.classList.add("is-shaking");
      });
      t2.append(el("strong", "", "Error Shake"), el("small", "", "340ms horizontal oscillation"), shakeBtn);

      // 3. Gradient Border Glow & Levitate
      const t3 = el("div", "fx-tile");
      const gWrap = el("div", "gradient-border-box fx-levitate");
      const gIn = el("div", "gradient-border-inner");
      gIn.append(el("strong", "", "Gradient Border"), el("p", "pattern-summary", "Floating + luminous 2px trim"));
      gWrap.appendChild(gIn);
      t3.appendChild(gWrap);

      // 4. Typewriter Caret
      const t4 = el("div", "fx-tile");
      const tw = el("span", "fx-typewriter", "streaming_tokens_ready");
      t4.append(el("strong", "", "Typewriter Caret"), tw, el("small", "", "Stepped cursor blink"));

      grid.append(t1, t2, t3, t4);
      root.appendChild(grid);
    },
  },
  {
    id: "sliders-carousels-gallery",
    category: "Forms & Validation",
    title: "Sliders, Dual-Range Price Band, Stepper Counter & Controlled Carousel",
    summary:
      "Demonstrates single-handle & dual-handle range sliders with clamped min/max bounds, a -/+ numeric stepper counter, and an accessible slide carousel with arrows, dots, and Pause toggle.",
    searchKeywords: "sliders range dual handle carousel slides arrows dots pause stepper counter",
    primitives: ["<input type=\"range\">", "aria-roledescription=\"carousel\"", "tabular-nums"],
    pitfalls: "Auto-playing slide carousels with no Pause button or letting dual-range handles cross past each other.",
    whenToUse:
      "Price/budget filters, zoom/volume sliders, quantity steppers, and multi-slide feature tours.",
    accessibility:
      "Provide explicit Pause/Play for any auto-advancing carousel (WCAG 2.2.2) and disable stepper buttons at min/max bounds.",
    references: [
      { label: "ARIA Carousel Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/carousel/" },
    ],
    code: {
      html: `<input type="range" min="0" max="500" />`,
      css: `.dot-btn[aria-current="true"] { width: 24px; border-radius: 999px; background: var(--accent); }`,
      js: `minVal = Math.min(Number(minRange.value), maxVal - 20);`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");

      // 1. Dual Range + Stepper
      const rangeBox = el("div", "dual-range-box");
      let minP = 80;
      let maxP = 340;
      const rangeReadout = el("strong", "", `Price Range: $${minP} — $${maxP}`);
      const rMin = el("input");
      rMin.type = "range"; rMin.min = "0"; rMin.max = "500"; rMin.value = String(minP); rMin.setAttribute("aria-label", "Minimum price");
      const rMax = el("input");
      rMax.type = "range"; rMax.min = "0"; rMax.max = "500"; rMax.value = String(maxP); rMax.setAttribute("aria-label", "Maximum price");
      rMin.addEventListener("input", () => {
        minP = Math.min(Number(rMin.value), maxP - 20);
        rMin.value = String(minP);
        rangeReadout.textContent = `Price Range: $${minP} — $${maxP}`;
      });
      rMax.addEventListener("input", () => {
        maxP = Math.max(Number(rMax.value), minP + 20);
        rMax.value = String(maxP);
        rangeReadout.textContent = `Price Range: $${minP} — $${maxP}`;
      });

      let qty = 2;
      const stepRow = el("div", "demo-row");
      const dec = el("button", "copy-btn", "−");
      dec.type = "button";
      const qtyTxt = el("strong", "", `Seats: ${qty}`);
      const inc = el("button", "copy-btn", "+");
      inc.type = "button";
      function syncQty() {
        qtyTxt.textContent = `Seats: ${qty}`;
        dec.disabled = qty <= 1;
        inc.disabled = qty >= 10;
      }
      dec.addEventListener("click", () => { if (qty > 1) { qty--; syncQty(); } });
      inc.addEventListener("click", () => { if (qty < 10) { qty++; syncQty(); } });
      syncQty();
      stepRow.append(el("span", "", "Numeric Stepper:"), dec, qtyTxt, inc);
      rangeBox.append(rangeReadout, rMin, rMax, stepRow);

      // 2. Controlled Slide Carousel
      const slides = [
        ["Slide 1 / 3 — Semantic Tokens", "Switch 12 aesthetics cleanly with zero hardcoded hex colors."],
        ["Slide 2 / 3 — Zero-Build Architecture", "Ships plain HTML, CSS, and JS with instant static hosting."],
        ["Slide 3 / 3 — Keyboard & Screen-Reader Safe", "Includes Pause toggle, dot indicators, and Prev/Next buttons."],
      ];
      let slideIdx = 0;
      let paused = true;
      const cBox = el("section", "carousel-box");
      cBox.setAttribute("aria-roledescription", "carousel");
      const view = el("div", "carousel-slide-view");
      const controls = el("div", "demo-row");
      const prev = el("button", "copy-btn", "Prev");
      prev.type = "button";
      const next = el("button", "copy-btn", "Next");
      next.type = "button";
      const pauseBtn = el("button", "copy-btn", "Auto-Play: Off");
      pauseBtn.type = "button";
      const dots = el("div", "carousel-dots");

      function drawSlide() {
        view.replaceChildren(el("strong", "", slides[slideIdx][0]), el("p", "pattern-summary", slides[slideIdx][1]));
        dots.replaceChildren();
        slides.forEach((_, idx) => {
          const d = el("button", "dot-btn");
          d.type = "button";
          d.setAttribute("aria-label", `Show slide ${idx + 1}`);
          if (idx === slideIdx) d.setAttribute("aria-current", "true");
          d.addEventListener("click", () => { slideIdx = idx; drawSlide(); });
          dots.appendChild(d);
        });
      }

      prev.addEventListener("click", () => { slideIdx = (slideIdx - 1 + slides.length) % slides.length; drawSlide(); });
      next.addEventListener("click", () => { slideIdx = (slideIdx + 1) % slides.length; drawSlide(); });
      let timer = null;
      pauseBtn.addEventListener("click", () => {
        paused = !paused;
        pauseBtn.textContent = paused ? "Auto-Play: Off" : "Auto-Play: On";
        clearInterval(timer);
        if (!paused) {
          timer = setInterval(() => {
            if (!cBox.isConnected) { clearInterval(timer); return; }
            slideIdx = (slideIdx + 1) % slides.length;
            drawSlide();
          }, 2600);
        }
      });

      controls.append(prev, dots, next, pauseBtn);
      drawSlide();
      cBox.append(view, controls);

      wrap.append(rangeBox, cBox);
      root.appendChild(wrap);
    },
  },
  {
    id: "options-menus-selectors",
    category: "Forms & Validation",
    title: "Options Kit: Radio Cards, Indeterminate Tree, Combobox & Tag Chips",
    summary:
      "Showcases rich selection patterns: Radio Option Tiles (:has(:checked)), Indeterminate \"Select All\" Checkbox group, Searchable Combobox filter, Removable Tag Chips, and Grouped Action Menu.",
    searchKeywords: "options radio cards indeterminate checkbox combobox autocomplete tags chips dropdown menu",
    primitives: [":has(input:checked)", "input.indeterminate = true", "role=\"combobox\"", "removable chips"],
    pitfalls: "Failing to sync parent indeterminate checkbox state or forgetting accessible labels on tag remove buttons.",
    whenToUse:
      "Plan selectors, permission matrices, multi-tag filters, and searchable country/timezone pickers.",
    accessibility:
      "Back Radio Card Tiles with real <input type=\"radio\"> elements so keyboard Arrow navigation works natively.",
    references: [
      { label: "ARIA Combobox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/" },
    ],
    code: {
      html: `<label class="radio-tile"><input type="radio" name="tier" /> Pro</label>`,
      css: `.radio-tile:has(input:checked) { border-color: var(--accent); background: var(--accent-soft); }`,
      js: `parentChk.indeterminate = someChecked && !allChecked;`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");

      // 1. Radio Card Group
      const radioGrid = el("div", "radio-card-grid");
      ["Starter (Free)", "Team ($19/mo)", "Enterprise (Custom)"].forEach((plan, idx) => {
        const lbl = el("label", "radio-tile");
        const r = el("input");
        r.type = "radio"; r.name = "atlas-plan-radio"; r.checked = idx === 1;
        lbl.append(r, el("strong", "", plan), el("small", "", "Arrow keys switch selection"));
        radioGrid.appendChild(lbl);
      });

      // 2. Indeterminate Checkbox Group
      const chkBox = el("div", "spec-card");
      const parentLbl = el("label", "demo-row");
      const parentChk = el("input");
      parentChk.type = "checkbox";
      parentLbl.append(parentChk, el("strong", "", "All Permissions (Indeterminate Parent)"));
      const childChks = [];
      const childList = el("div", "demo-row");
      ["Read", "Write", "Deploy"].forEach((perm, i) => {
        const cl = el("label", "demo-row");
        const c = el("input");
        c.type = "checkbox";
        c.checked = i < 2;
        c.addEventListener("change", syncParent);
        childChks.push(c);
        cl.append(c, el("span", "", perm));
        childList.appendChild(cl);
      });
      function syncParent() {
        const count = childChks.filter((c) => c.checked).length;
        parentChk.checked = count === childChks.length;
        parentChk.indeterminate = count > 0 && count < childChks.length;
      }
      parentChk.addEventListener("change", () => {
        childChks.forEach((c) => { c.checked = parentChk.checked; });
        syncParent();
      });
      syncParent();
      chkBox.append(parentLbl, childList);

      // 3. Searchable Combobox
      const comboWrap = el("div", "spec-card");
      const regions = ["us-east-1 (Virginia)", "eu-west-1 (Dublin)", "ap-south-1 (Mumbai)", "ap-northeast-1 (Tokyo)", "eu-central-1 (Frankfurt)"];
      const comboInput = el("input", "inline-input");
      comboInput.type = "text";
      comboInput.setAttribute("role", "combobox");
      comboInput.setAttribute("aria-expanded", "false");
      comboInput.setAttribute("aria-autocomplete", "list");
      comboInput.placeholder = "Search deployment region (combobox)...";
      const comboList = el("div", "cmd-list");
      comboList.setAttribute("role", "listbox");
      comboList.hidden = true;
      const comboStatus = el("small", "", "Selected region: none");

      function drawCombo() {
        comboList.replaceChildren();
        const q = comboInput.value.trim().toLowerCase();
        const matches = regions.filter((r) => !q || r.toLowerCase().includes(q));
        matches.forEach((reg) => {
          const opt = el("button", "cmd-item", reg);
          opt.type = "button";
          opt.setAttribute("role", "option");
          opt.addEventListener("click", () => {
            comboInput.value = reg;
            comboStatus.textContent = `Selected region: ${reg}`;
            comboList.hidden = true;
            comboInput.setAttribute("aria-expanded", "false");
          });
          comboList.appendChild(opt);
        });
      }
      comboInput.addEventListener("focus", () => {
        drawCombo();
        comboList.hidden = false;
        comboInput.setAttribute("aria-expanded", "true");
      });
      comboInput.addEventListener("input", () => {
        drawCombo();
        comboList.hidden = false;
        comboInput.setAttribute("aria-expanded", "true");
      });
      comboWrap.append(el("strong", "", "Searchable Combobox"), comboInput, comboList, comboStatus);

      // 4. Tag / Chip Multi-Select
      const tags = ["CSS Grid", "Motion", "A11y"];
      const tagBox = el("div", "tag-input-box");
      const tagInput = el("input", "cmd-input");
      tagInput.type = "text";
      tagInput.placeholder = "Add tag + Enter...";
      tagInput.style.minWidth = "130px";

      function drawTags() {
        tagBox.replaceChildren();
        tags.forEach((t, idx) => {
          const chip = el("span", "tag-chip", t);
          const rm = el("button", "copy-btn", "×");
          rm.type = "button";
          rm.setAttribute("aria-label", `Remove ${t}`);
          rm.addEventListener("click", () => { tags.splice(idx, 1); drawTags(); });
          chip.appendChild(rm);
          tagBox.appendChild(chip);
        });
        tagBox.appendChild(tagInput);
      }
      tagInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && tagInput.value.trim()) {
          e.preventDefault();
          const v = tagInput.value.trim();
          if (!tags.includes(v)) tags.push(v);
          tagInput.value = "";
          drawTags();
        } else if (e.key === "Backspace" && !tagInput.value && tags.length) {
          tags.pop();
          drawTags();
        }
      });
      drawTags();

      wrap.append(radioGrid, chkBox, comboWrap, tagBox);
      root.appendChild(wrap);
    },
  },
  {
    id: "drawers-sheets-modals",
    category: "Layout & Navigation",
    title: "Slide-Over Drawers, Mobile Bottom Sheets & Destructive Confirmations",
    summary:
      "Demonstrates three specialized overlay patterns built on native <dialog>.showModal(): a right-edge Slide-Over Drawer, a thumb-friendly Bottom Sheet, and a two-step Type-to-Confirm Destructive Modal.",
    searchKeywords: "drawer slide over bottom sheet confirmation modal destructive type to confirm dialog",
    primitives: ["<dialog>.showModal()", "::backdrop", "type-to-confirm safety"],
    pitfalls: "Using ambiguous \"OK / Cancel\" buttons on irreversible deletes or missing Escape close handlers.",
    whenToUse:
      "Shopping carts & filter drawers (slide-over), mobile action sheets (bottom sheet), and irreversible account/repo deletions.",
    accessibility:
      "Use descriptive action verbs (\"Delete Workspace\") and always include a clearly labelled Cancel button.",
    references: [
      { label: "MDN: HTML <dialog> element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog" },
    ],
    code: {
      html: `<dialog class="drawer-dialog">...</dialog>\n<dialog class="sheet-dialog"><div class="sheet-grabber"></div>...</dialog>`,
      css: `.drawer-dialog { margin: 0 0 0 auto; height: 100vh; }\n.sheet-dialog { margin: auto auto 0 auto; border-radius: 24px 24px 0 0; }`,
      js: `confirmBtn.disabled = input.value !== "DELETE";`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const status = el("p", "pattern-summary", "Open any overlay pattern below (press Escape or Close to dismiss).");
      const row = el("div", "demo-row");

      // 1. Slide-Over Drawer
      const drawer = el("dialog", "drawer-dialog");
      const closeDrawer = el("button", "demo-btn secondary", "Close Drawer");
      closeDrawer.type = "button";
      closeDrawer.addEventListener("click", () => drawer.close());
      drawer.append(
        el("h3", "", "Filter & Inspector Drawer"),
        el("p", "pattern-summary", "Anchored to the right viewport edge with native top-layer focus trapping."),
        closeDrawer
      );
      const openDrawerBtn = el("button", "demo-btn", "Open Slide-Over Drawer");
      openDrawerBtn.type = "button";
      openDrawerBtn.addEventListener("click", () => drawer.showModal());

      // 2. Mobile Bottom Sheet
      const sheet = el("dialog", "sheet-dialog");
      const closeSheet = el("button", "demo-btn secondary", "Done");
      closeSheet.type = "button";
      closeSheet.addEventListener("click", () => sheet.close());
      sheet.append(
        el("div", "sheet-grabber"),
        el("h3", "", "Mobile Action Bottom Sheet"),
        el("p", "pattern-summary", "Docked to the bottom thumb zone for ergonomic one-handed mobile actions."),
        closeSheet
      );
      const openSheetBtn = el("button", "demo-btn secondary", "Open Bottom Sheet");
      openSheetBtn.type = "button";
      openSheetBtn.addEventListener("click", () => sheet.showModal());

      // 3. Destructive Type-to-Confirm Modal
      const confirmDlg = el("dialog", "atlas-dialog");
      const dlgInner = el("div", "split-col");
      const typeBox = el("input", "inline-input");
      typeBox.type = "text";
      typeBox.placeholder = "Type DELETE to unlock";
      const execDelete = el("button", "demo-btn btn-danger", "Delete Workspace");
      execDelete.type = "button";
      execDelete.disabled = true;
      const cancelDel = el("button", "demo-btn secondary", "Cancel");
      cancelDel.type = "button";

      typeBox.addEventListener("input", () => {
        execDelete.disabled = typeBox.value.trim() !== "DELETE";
      });
      execDelete.addEventListener("click", () => {
        confirmDlg.close();
        status.textContent = "Confirmed destructive action (simulated safely).";
      });
      cancelDel.addEventListener("click", () => confirmDlg.close());
      const btnRow = el("div", "demo-row");
      btnRow.append(cancelDel, execDelete);
      dlgInner.append(
        el("h3", "", "Delete Workspace?"),
        el("p", "pattern-summary", "This action cannot be undone. Type DELETE below to confirm."),
        typeBox,
        btnRow
      );
      confirmDlg.appendChild(dlgInner);

      const openDelBtn = el("button", "demo-btn btn-danger", "Destructive Confirmation");
      openDelBtn.type = "button";
      openDelBtn.addEventListener("click", () => {
        typeBox.value = "";
        execDelete.disabled = true;
        confirmDlg.showModal();
        typeBox.focus();
      });

      row.append(openDrawerBtn, openSheetBtn, openDelBtn);
      wrap.append(row, status, drawer, sheet, confirmDlg);
      root.appendChild(wrap);
    },
  },
];

window.UIAtlas = window.UIAtlas || {};
window.UIAtlas.PATTERNS = PATTERNS;
})();
