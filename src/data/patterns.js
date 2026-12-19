/**
 * Catalog of UI patterns, motion recipes, surface effects, and interactive widgets.
 * Every demo renderer constructs DOM safely without innerHTML.
 */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export const PATTERNS = [
  {
    id: "fluid-gradient-type",
    category: "Foundations & Themes",
    title: "Fluid Typography & Gradient-Clipped Headlines",
    summary:
      "Scales display titles smoothly across viewports with CSS clamp(), tight negative tracking, and linear-gradient clipped focus phrases.",
    whenToUse:
      "Hero headlines and marketing statements that need punchy typographic hierarchy without breakpoint jumps.",
    accessibility:
      "Use real heading levels (<h1>–<h3>), avoid gradient text on small body copy, and ensure solid fallback color contrast.",
    references: [
      { label: "MDN: CSS clamp()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/clamp" },
      { label: "MDN: background-clip", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/background-clip" },
    ],
    code: {
      html: `<h2 class="fluid-hero-title">\n  Master complex topics <span class="gradient-focus">faster.</span>\n</h2>`,
      css: `.fluid-hero-title {\n  font-size: clamp(2rem, 4.8vw, 3.6rem);\n  font-weight: 700;\n  letter-spacing: -0.055em;\n  line-height: 1.04;\n}\n.gradient-focus {\n  background: linear-gradient(110deg, #fa5037, #ff385c 45%, #d4115b);\n  -webkit-background-clip: text;\n  background-clip: text;\n  -webkit-text-fill-color: transparent;\n}`,
      js: `// Pure CSS — zero JavaScript required.`,
    },
    renderDemo(root) {
      const h = el("h2", "fluid-hero-title", "Master complex concepts ");
      h.appendChild(el("span", "gradient-focus", "effortlessly."));
      const sub = el(
        "p",
        "pattern-summary",
        "Toggle Desktop / Mobile frame or switch themes in the top toolbar to inspect the fluid scale."
      );
      const wrap = el("div", "demo-stack");
      wrap.append(h, sub);
      root.appendChild(wrap);
    },
  },
  {
    id: "pastel-category-tokens",
    category: "Foundations & Themes",
    title: "Pastel Category Tokens & Tinted Elevation Shadows",
    summary:
      "Pairs soft domain-coded pastel surfaces with high-contrast dark ink and warm-tinted multi-stop box-shadows instead of harsh black drop shadows.",
    whenToUse:
      "Subject cards, topic tags, or multi-track product shelves where color communicates category identity.",
    accessibility:
      "Always pair light pastel fills with dark text (#1f1f24) to preserve WCAG AA contrast even when the outer page switches to Dark Contrast mode.",
    references: [
      { label: "MDN: CSS Custom Properties", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties" },
      { label: "WCAG Contrast Guidelines", url: "https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html" },
    ],
    code: {
      html: `<div class="swatch-grid">\n  <div class="pastel-card pastel-sky">Physics<small>--pastel-sky</small></div>\n  <div class="pastel-card pastel-rose">Chemistry<small>--pastel-rose</small></div>\n</div>`,
      css: `:root {\n  --pastel-sky: #ceebfc;\n  --pastel-rose: #fcdada;\n  --shadow-card: 0 12px 32px -12px rgba(54, 27, 49, 0.16), 0 2px 8px rgba(54, 27, 49, 0.06);\n}`,
      js: `// Tokens inherit across all theme modes via CSS custom properties.`,
    },
    renderDemo(root) {
      const items = [
        ["pastel-sky", "Physics", "#ceebfc"],
        ["pastel-rose", "Chemistry", "#fcdada"],
        ["pastel-amber", "Mathematics", "#fdeccd"],
        ["pastel-mint", "Biology", "#e9f7de"],
        ["pastel-lavender", "Computer Sci", "#efe3f5"],
      ];
      const grid = el("div", "swatch-grid");
      for (const [cls, label, hex] of items) {
        const card = el("div", `pastel-card ${cls}`, label);
        card.appendChild(el("small", "", hex));
        grid.appendChild(card);
      }
      root.appendChild(grid);
    },
  },
  {
    id: "scroll-progress-sticky",
    category: "Scroll & Motion",
    title: "Scroll-Linked Progress Hairline & Sticky Story Track",
    summary:
      "Pins a micro-progress bar under a sticky header and tracks scroll ratio inside a section, matching native CSS animation-timeline: scroll() semantics.",
    whenToUse:
      "Long-form guides, product tour tracks, and sticky visual explainers where scroll position drives reveal progress.",
    accessibility:
      "Disable scroll-scrubbed transforms under prefers-reduced-motion: reduce and keep all content readable without motion.",
    references: [
      { label: "MDN: animation-timeline", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline" },
      { label: "W3C Scroll-Driven Animations", url: "https://drafts.csswg.org/scroll-animations-1/" },
    ],
    code: {
      html: `<div class="scroll-box">\n  <div class="scroll-box-header">Scroll inside this preview</div>\n  <div class="scroll-hairline"></div>\n  <div class="scroll-filler">...</div>\n</div>`,
      css: `/* Modern native CSS (zero JS): */\n.header::after {\n  transform-origin: left;\n  animation: progress linear both;\n  animation-timeline: scroll(root);\n}\n@keyframes progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }`,
      js: `box.addEventListener("scroll", () => {\n  const max = box.scrollHeight - box.clientHeight;\n  box.style.setProperty("--scroll-ratio", max > 0 ? (box.scrollTop / max).toFixed(3) : "0");\n});`,
    },
    renderDemo(root) {
      const box = el("div", "scroll-box");
      const header = el("div", "scroll-box-header", "Scroll inside this box to drive the progress bar (0%)");
      const line = el("div", "scroll-hairline");
      const filler = el("div", "scroll-filler");
      const stageWrap = el("div", "sticky-stage-wrap");
      const leftCol = el("div", "demo-stack");
      for (let i = 1; i <= 5; i++) {
        leftCol.appendChild(el("div", "mask-chip", `Chapter ${i}: Scroll-driven cue`));
      }
      const sticky = el("div", "sticky-card");
      sticky.append(
        el("strong", "", "Sticky Stage"),
        el("p", "pattern-summary", "Stays pinned while adjacent story steps scroll past.")
      );
      stageWrap.append(leftCol, sticky);
      filler.appendChild(stageWrap);
      box.append(header, line, filler);
      box.addEventListener("scroll", () => {
        const max = box.scrollHeight - box.clientHeight;
        const ratio = max > 0 ? box.scrollTop / max : 0;
        box.style.setProperty("--scroll-ratio", ratio.toFixed(3));
        header.textContent = `Scroll inside this box to drive the progress bar (${Math.round(ratio * 100)}%)`;
      });
      root.appendChild(box);
    },
  },
  {
    id: "edge-mask-glass",
    category: "Surfaces & 3D",
    title: "Soft-Edge CSS Masking & Glassmorphic Overlay",
    summary:
      "Combines backdrop-filter saturation blur with CSS mask-image edge fades so scrolling cards and modal overlays blend smoothly.",
    whenToUse:
      "Sticky toolbars, horizontal carousels, media lightbox bars, and floating HUD panels.",
    accessibility:
      "Ensure sufficient background opacity behind glass text so contrast stays >= 4.5:1 regardless of underlying shapes.",
    references: [
      { label: "MDN: mask-image", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image" },
      { label: "MDN: backdrop-filter", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter" },
    ],
    code: {
      html: `<div class="masked-strip">...</div>\n<div class="glass-stage">\n  <div class="glass-panel">Frosted surface</div>\n</div>`,
      css: `.masked-strip {\n  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);\n}\n.glass-panel {\n  background: rgba(255, 255, 255, 0.12);\n  backdrop-filter: saturate(165%) blur(22px);\n}`,
      js: `// Pure CSS effect.`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const strip = el("div", "masked-strip");
      ["Edge-fade chip 1", "Edge-fade chip 2", "Edge-fade chip 3", "Edge-fade chip 4", "Edge-fade chip 5"].forEach(
        (txt) => strip.appendChild(el("div", "mask-chip", txt))
      );

      const glass = el("div", "glass-stage");
      glass.append(el("div", "glass-orb-one"), el("div", "glass-orb-two"));
      const panel = el("div", "glass-panel");
      panel.append(
        el("strong", "", "Saturated Frosted Glass"),
        el("p", "", "Uses backdrop-filter: saturate(165%) blur(22px) with a translucent specular border.")
      );
      glass.appendChild(panel);
      wrap.append(strip, glass);
      root.appendChild(wrap);
    },
  },
  {
    id: "pointer-3d-tilt",
    category: "Surfaces & 3D",
    title: "Pointer-Tracking 3D Tilt & Micro-Interactions",
    summary:
      "Tracks normalized pointer offsets into CSS custom properties (--look-x, --look-y) for perspective tilt, automatically suppressed on touch devices and Reduced Motion.",
    whenToUse:
      "Feature showcase mockups, interactive cards, and tactile media previews.",
    accessibility:
      "Gate hover tilt behind @media (hover: hover) and (pointer: fine) and honor Motion: Reduced.",
    references: [
      { label: "MDN: perspective", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/perspective" },
      { label: "MDN: hover media feature", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/hover" },
    ],
    code: {
      html: `<div class="tilt-stage"><div class="tilt-card">Move pointer here</div></div>`,
      css: `.tilt-stage { perspective: 1450px; }\n.tilt-card {\n  transform: rotateX(calc(var(--look-y, 0) * -10deg)) rotateY(calc(var(--look-x, 0) * 12deg));\n}`,
      js: `stage.addEventListener("pointermove", (e) => {\n  const r = stage.getBoundingClientRect();\n  card.style.setProperty("--look-x", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));\n  card.style.setProperty("--look-y", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));\n});`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const stage = el("div", "tilt-stage");
      const card = el("div", "tilt-card");
      card.append(
        el("strong", "", "Interactive 3D Device Card"),
        el("p", "", "Move your pointer over this card. Toggle Motion: Reduced in the top bar to verify fallback.")
      );
      stage.appendChild(card);
      stage.addEventListener("pointermove", (e) => {
        if (document.documentElement.dataset.motion === "reduced") return;
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--look-x", x.toFixed(3));
        card.style.setProperty("--look-y", y.toFixed(3));
      });
      stage.addEventListener("pointerleave", () => {
        card.style.setProperty("--look-x", "0");
        card.style.setProperty("--look-y", "0");
      });

      const microRow = el("div", "demo-row");
      const beacon = el("button", "pulse-beacon", "▶");
      beacon.type = "button";
      beacon.setAttribute("aria-label", "Pulse play button demo");
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 120 36");
      svg.setAttribute("width", "120");
      svg.setAttribute("height", "36");
      svg.classList.add("stroke-svg", "drawn");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M6 26 C 28 4, 54 32, 82 10 T 114 20");
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "3");
      path.setAttribute("stroke-linecap", "round");
      svg.appendChild(path);
      const replayBtn = el("button", "demo-btn secondary", "Replay SVG Stroke");
      replayBtn.type = "button";
      replayBtn.addEventListener("click", () => {
        svg.classList.remove("drawn");
        void svg.getBoundingClientRect();
        svg.classList.add("drawn");
      });
      microRow.append(beacon, svg, replayBtn);
      wrap.append(stage, microRow);
      root.appendChild(wrap);
    },
  },
  {
    id: "css-3d-book-shelf",
    category: "Surfaces & 3D",
    title: "CSS-Only 3D Stacked-Edge Book Shelf",
    summary:
      "Simulates tilted physical books with repeating-linear-gradient page edges, inner spine shadows, and hover/active 3D lift.",
    whenToUse:
      "Document libraries, past-paper archives, digital catalogs, or interactive card decks.",
    accessibility:
      "Use native <button> elements with aria-pressed state and keyboard focus outlines.",
    references: [
      { label: "MDN: repeating-linear-gradient", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/repeating-linear-gradient" },
    ],
    code: {
      html: `<button class="book-3d pastel-sky" aria-pressed="false">Physics</button>`,
      css: `.book-3d::before {\n  content: "";\n  background: repeating-linear-gradient(to bottom, #fff 0 2px, #ded9dd 2px 4px);\n}\n.book-3d:hover { transform: translateY(-6px) rotateY(-12deg); }`,
      js: `book.addEventListener("click", () => book.setAttribute("aria-pressed", String(next)));`,
    },
    renderDemo(root) {
      const books = [
        ["pastel-sky", "-6deg", "Physics", "72 modules"],
        ["pastel-rose", "-2deg", "Chemistry", "64 modules"],
        ["pastel-amber", "3deg", "Calculus", "98 modules"],
        ["pastel-mint", "6deg", "Biology", "55 modules"],
      ];
      const shelf = el("div", "book-shelf");
      const status = el("p", "pattern-summary", "Click any book cover to toggle its active open state.");
      for (const [cls, tilt, title, meta] of books) {
        const btn = el("button", `book-3d ${cls}`);
        btn.type = "button";
        btn.style.setProperty("--tilt", tilt);
        btn.setAttribute("aria-pressed", "false");
        btn.append(el("strong", "", title), el("small", "", meta));
        btn.addEventListener("click", () => {
          const active = btn.getAttribute("aria-pressed") === "true";
          btn.setAttribute("aria-pressed", String(!active));
          status.textContent = !active ? `Selected "${title}" (${meta}).` : "Click any book cover to toggle its active open state.";
        });
        shelf.appendChild(btn);
      }
      const wrap = el("div", "demo-stack");
      wrap.append(shelf, status);
      root.appendChild(wrap);
    },
  },
  {
    id: "ai-chip-walkthrough",
    category: "Interactive Widgets",
    title: "Interactive AI Prompt & Follow-Up Chips",
    summary:
      "Demonstrates an AI assistant experience on a marketing or docs page using pre-authored follow-up chips (aria-pressed) with zero live API cost.",
    whenToUse:
      "Landing page product previews, interactive onboarding tours, and static documentation demos.",
    accessibility:
      "Use role=\"group\" with aria-pressed buttons and announce updated replies cleanly in the DOM.",
    references: [
      { label: "ARIA Authoring Practices: Buttons", url: "https://www.w3.org/WAI/ARIA/apg/patterns/button/" },
    ],
    code: {
      html: `<div class="ai-card">\n  <div class="ai-bubble" id="reply">...</div>\n  <div role="group" aria-label="Follow-ups">...</div>\n</div>`,
      css: `.demo-btn[aria-pressed="true"] { background: var(--accent-strong); color: #fff; }`,
      js: `chip.addEventListener("click", () => {\n  reply.textContent = answers[chip.dataset.key];\n});`,
    },
    renderDemo(root) {
      const answers = {
        base: "KE = 0.5 x m x v^2 = 0.5 x 2 x 3^2 = 9 J.",
        square: "Velocity is 3 m/s, and squaring it gives 3 x 3 = 9.",
        double: "Doubling velocity to 6 m/s quadruples kinetic energy to 36 J.",
      };
      const card = el("div", "ai-card");
      card.appendChild(el("strong", "", "Prompt: A 2 kg object moves at 3 m/s. Find kinetic energy."));
      const bubble = el("div", "ai-bubble", answers.base);
      const group = el("div", "demo-row");
      group.setAttribute("role", "group");
      group.setAttribute("aria-label", "Ask a follow-up");

      const chips = [
        ["base", "Step-by-step"],
        ["square", "Why 3^2?"],
        ["double", "What if speed doubles?"],
      ];
      const buttons = [];
      for (const [key, label] of chips) {
        const b = el("button", "demo-btn secondary", label);
        b.type = "button";
        b.setAttribute("aria-pressed", key === "base" ? "true" : "false");
        b.addEventListener("click", () => {
          buttons.forEach((btn) => btn.setAttribute("aria-pressed", "false"));
          b.setAttribute("aria-pressed", "true");
          bubble.textContent = answers[key];
        });
        buttons.push(b);
        group.appendChild(b);
      }
      card.append(bubble, group);
      root.appendChild(card);
    },
  },
  {
    id: "radial-quiz-dial",
    category: "Interactive Widgets",
    title: "Dark Radial-Dial MCQ Quiz Widget",
    summary:
      "A focused dark-surface interactive quiz featuring a glowing SVG arc progress ring, instant right/wrong feedback, and multi-question progression.",
    whenToUse:
      "Interactive skill checks, onboarding quizzes, and high-contrast practice sections.",
    accessibility:
      "Disable option buttons after selection, convey correctness with text labels (not color alone), and provide a keyboard-focusable Next control.",
    references: [
      { label: "MDN: SVG stroke-dashoffset", url: "https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/stroke-dashoffset" },
    ],
    code: {
      html: `<section class="quiz-dark">...</section>`,
      css: `.quiz-arc {\n  stroke: #ff385c;\n  filter: drop-shadow(0 0 6px rgba(255, 56, 92, 0.55));\n}`,
      js: `arc.style.strokeDashoffset = String(circumference * (1 - progress));`,
    },
    renderDemo(root) {
      const questions = [
        {
          topic: "1/2 Physics",
          prompt: "An object travels 100 m in 5 s. What is its average speed?",
          options: ["10 m/s", "20 m/s", "50 m/s"],
          answer: 1,
          explain: "Average speed = distance / time = 100 / 5 = 20 m/s.",
        },
        {
          topic: "2/2 Chemistry",
          prompt: "What is the pH of pure water at 25 C?",
          options: ["5", "7", "9"],
          answer: 1,
          explain: "Pure neutral water at 25 C has a pH of 7.",
        },
      ];
      let index = 0;
      const box = el("section", "quiz-dark");

      function draw() {
        box.replaceChildren();
        const q = questions[index];
        const head = el("div", "quiz-head");
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 64 64");
        svg.classList.add("quiz-dial");
        const bg = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        bg.setAttribute("cx", "32");
        bg.setAttribute("cy", "32");
        bg.setAttribute("r", "26");
        bg.setAttribute("fill", "none");
        bg.setAttribute("stroke", "rgba(255,255,255,0.16)");
        bg.setAttribute("stroke-width", "6");
        const arc = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        arc.setAttribute("cx", "32");
        arc.setAttribute("cy", "32");
        arc.setAttribute("r", "26");
        arc.classList.add("quiz-arc");
        const c = 2 * Math.PI * 26;
        arc.setAttribute("stroke-dasharray", c.toFixed(1));
        arc.setAttribute("stroke-dashoffset", (c * (1 - (index + 1) / questions.length)).toFixed(1));
        svg.append(bg, arc);

        const titleWrap = el("div");
        titleWrap.append(el("small", "", q.topic), el("h3", "", q.prompt));
        head.append(svg, titleWrap);

        const opts = el("div", "quiz-options");
        const feedback = el("p", "", "");
        const nextBtn = el("button", "demo-btn", index === questions.length - 1 ? "Restart quiz" : "Next question");
        nextBtn.type = "button";
        nextBtn.hidden = true;
        nextBtn.addEventListener("click", () => {
          index = (index + 1) % questions.length;
          draw();
        });

        const optionBtns = [];
        q.options.forEach((optText, i) => {
          const btn = el("button", "quiz-option", optText);
          btn.type = "button";
          btn.addEventListener("click", () => {
            optionBtns.forEach((b, idx) => {
              b.disabled = true;
              if (idx === q.answer) b.classList.add("correct");
            });
            if (i === q.answer) {
              feedback.textContent = `Correct — ${q.explain}`;
            } else {
              btn.classList.add("wrong");
              feedback.textContent = `Not quite — ${q.explain}`;
            }
            nextBtn.hidden = false;
          });
          optionBtns.push(btn);
          opts.appendChild(btn);
        });

        box.append(head, opts, feedback, nextBtn);
      }

      draw();
      root.appendChild(box);
    },
  },
  {
    id: "disclosure-showreel-modal",
    category: "Interactive Widgets",
    title: "Disclosure FAQ Accordion, Portrait Reels & Lightbox Dialog",
    summary:
      "Combines aria-expanded FAQ disclosure rows, vertical story cards, and a native HTML <dialog> modal with backdrop blur and keyboard Escape handling.",
    whenToUse:
      "FAQs, video lesson carousels, quick-jump site search, and QR/app handoff dialogs.",
    accessibility:
      "Native <dialog>.showModal() handles focus trapping, Escape-to-close, and backdrop styling automatically.",
    references: [
      { label: "MDN: HTML <dialog> element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog" },
      { label: "ARIA Disclosure Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/" },
    ],
    code: {
      html: `<button aria-expanded="false" aria-controls="faq-1">Question</button>\n<div id="faq-1" hidden>Answer</div>\n<dialog class="atlas-dialog">...</dialog>`,
      css: `.atlas-dialog::backdrop {\n  background: rgba(15, 14, 20, 0.6);\n  backdrop-filter: blur(6px);\n}`,
      js: `card.addEventListener("click", () => dialog.showModal());`,
    },
    renderDemo(root) {
      const wrap = el("div", "demo-stack");
      const faqList = el("div");
      const faqs = [
        ["How does native <dialog> help accessibility?", "showModal() provides built-in Escape handling, top-layer stacking, and inert background behavior."],
        ["Why avoid innerHTML for interactive widgets?", "Constructing elements via textContent prevents DOM XSS even if data comes from user input or APIs."],
      ];
      faqs.forEach(([q, a], idx) => {
        const item = el("div", "faq-item");
        const btn = el("button", "faq-trigger");
        btn.type = "button";
        const spanQ = el("span", "", q);
        const icon = el("span", "", idx === 0 ? "x" : "+");
        btn.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
        btn.append(spanQ, icon);
        const panel = el("div", "faq-panel", a);
        panel.hidden = idx !== 0;
        btn.addEventListener("click", () => {
          const expanded = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", String(!expanded));
          panel.hidden = expanded;
          icon.textContent = expanded ? "+" : "x";
        });
        item.append(btn, panel);
        faqList.appendChild(item);
      });

      const dialog = el("dialog", "atlas-dialog");
      const dlgTitle = el("h3", "", "Preview Dialog");
      const dlgBody = el("p", "pattern-summary", "");
      const closeBtn = el("button", "demo-btn", "Close dialog");
      closeBtn.type = "button";
      closeBtn.addEventListener("click", () => dialog.close());
      dialog.append(dlgTitle, dlgBody, closeBtn);

      const reels = el("div", "reel-grid");
      [
        ["0:30", "Symmetry in Motion"],
        ["2:06", "Impulse & Momentum"],
        ["2:57", "Orbital Velocity"],
      ].forEach(([dur, title]) => {
        const card = el("button", "reel-card");
        card.type = "button";
        card.append(el("span", "reel-badge", dur), el("strong", "", title));
        card.addEventListener("click", () => {
          dlgTitle.textContent = title;
          dlgBody.textContent = `Opened native <dialog> lightbox for "${title}" (${dur}). Press Escape or Close.`;
          dialog.showModal();
        });
        reels.appendChild(card);
      });

      wrap.append(faqList, reels, dialog);
      root.appendChild(wrap);
    },
  },
];
