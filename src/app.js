(function () {
  const { PATTERNS } = window.UIAtlas;

  const state = {
  activeId: PATTERNS[0].id,
  activeTab: "preview",
  codeLang: "html",
  query: "",
};

const sidebarNav = document.getElementById("sidebarNav");
const docContent = document.getElementById("docContent");
const searchInput = document.getElementById("patternSearch");
const themeSelect = document.getElementById("themeSelect");
const motionToggle = document.getElementById("motionToggle");
const viewportToggle = document.getElementById("viewportToggle");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function setTheme(themeId) {
  document.documentElement.dataset.theme = themeId;
  if (themeSelect && themeSelect.value !== themeId) {
    themeSelect.value = themeId;
  }
}

function navigateToPattern(id) {
  state.activeId = id;
  state.activeTab = "preview";
  renderSidebar();
  renderPattern();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function getFilteredPatterns() {
  const q = state.query.trim().toLowerCase();
  if (!q) return PATTERNS;
  return PATTERNS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.code.css.toLowerCase().includes(q) ||
      (p.searchKeywords && p.searchKeywords.toLowerCase().includes(q))
  );
}

function renderSidebar() {
  sidebarNav.replaceChildren();
  const filtered = getFilteredPatterns();
  const grouped = new Map();

  for (const item of filtered) {
    if (!grouped.has(item.category)) grouped.set(item.category, []);
    grouped.get(item.category).push(item);
  }

  if (grouped.size === 0) {
    sidebarNav.appendChild(el("p", "pattern-summary", "No matching patterns or terms."));
    return;
  }

  for (const [category, items] of grouped.entries()) {
    const group = el("div");
    group.appendChild(el("h2", "nav-group-title", category));
    for (const item of items) {
      const btn = el("button", "nav-item", item.title);
      btn.type = "button";
      if (item.id === state.activeId) {
        btn.setAttribute("aria-current", "page");
      }
      btn.addEventListener("click", () => navigateToPattern(item.id));
      group.appendChild(btn);
    }
    sidebarNav.appendChild(group);
  }
}

function renderPattern() {
  docContent.replaceChildren();
  const pattern = PATTERNS.find((p) => p.id === state.activeId) || PATTERNS[0];

  const header = el("section", "pattern-header");
  header.append(
    el("span", "pattern-category", pattern.category),
    el("h1", "pattern-title", pattern.title),
    el("p", "pattern-summary", pattern.summary)
  );

  const tabBar = el("div", "tab-bar");
  tabBar.setAttribute("role", "tablist");

  const tabs = [
    ["preview", "Live Preview"],
    ["code", "Code (HTML / CSS / JS)"],
  ];
  for (const [tabId, label] of tabs) {
    const btn = el("button", "tab-btn", label);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(state.activeTab === tabId));
    btn.addEventListener("click", () => {
      state.activeTab = tabId;
      renderPattern();
    });
    tabBar.appendChild(btn);
  }

  docContent.append(header, tabBar);

  if (state.activeTab === "preview") {
    const frame = el("section", "preview-frame");
    pattern.renderDemo(frame, { navigateToPattern, setTheme });
    docContent.appendChild(frame);
  } else {
    const langBar = el("div", "demo-row");
    for (const lang of ["html", "css", "js"]) {
      const btn = el("button", "mode-pill", lang.toUpperCase());
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(state.codeLang === lang));
      btn.addEventListener("click", () => {
        state.codeLang = lang;
        renderPattern();
      });
      langBar.appendChild(btn);
    }

    const codePanel = el("section", "code-panel");
    const head = el("div", "code-panel-head");
    head.appendChild(el("span", "", `${pattern.id}.${state.codeLang}`));
    const copyBtn = el("button", "copy-btn", "Copy");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pattern.code[state.codeLang]);
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1200);
      } catch {
        copyBtn.textContent = "Copy failed";
      }
    });
    head.appendChild(copyBtn);

    const pre = el("pre");
    pre.appendChild(el("code", "", pattern.code[state.codeLang]));
    codePanel.append(head, pre);

    const wrap = el("div", "demo-stack");
    wrap.append(langBar, codePanel);
    docContent.appendChild(wrap);
  }

  const specs = el("section", "spec-grid");
  const useCard = el("div", "spec-card");
  useCard.append(el("h3", "", "When to Use"), el("p", "", pattern.whenToUse));

  const pitfallCard = el("div", "spec-card");
  pitfallCard.append(
    el("h3", "", "Common Pitfalls"),
    el("p", "", pattern.pitfalls || "Avoid coupling visual presentation tightly to raw DOM structure or omitting reduced-motion fallbacks.")
  );

  const a11yCard = el("div", "spec-card");
  a11yCard.append(el("h3", "", "Accessibility & Motion"), el("p", "", pattern.accessibility));

  const refCard = el("div", "spec-card");
  refCard.appendChild(el("h3", "", "Primitives & References"));
  if (pattern.primitives && pattern.primitives.length) {
    const chips = el("div", "primitive-chips");
    for (const prim of pattern.primitives) {
      chips.appendChild(el("span", "primitive-chip", prim));
    }
    refCard.appendChild(chips);
  }
  const refList = el("div", "ref-list");
  for (const ref of pattern.references) {
    const a = el("a", "ref-link", ref.label);
    a.href = ref.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    refList.appendChild(a);
  }
  refCard.appendChild(refList);

  specs.append(useCard, pitfallCard, a11yCard, refCard);
  docContent.appendChild(specs);
}

themeSelect.addEventListener("change", () => {
  setTheme(themeSelect.value);
});

motionToggle.addEventListener("click", () => {
  const isReduced = document.documentElement.dataset.motion === "reduced";
  document.documentElement.dataset.motion = isReduced ? "full" : "reduced";
  motionToggle.setAttribute("aria-pressed", String(!isReduced));
  motionToggle.textContent = isReduced ? "Motion: Full" : "Motion: Reduced";
});

viewportToggle.addEventListener("click", () => {
  const isMobile = document.documentElement.dataset.viewport === "mobile";
  document.documentElement.dataset.viewport = isMobile ? "desktop" : "mobile";
  viewportToggle.setAttribute("aria-pressed", String(!isMobile));
  viewportToggle.textContent = isMobile ? "Frame: Desktop" : "Frame: Mobile (390px)";
});

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  renderSidebar();
});

  renderSidebar();
  renderPattern();
})();
