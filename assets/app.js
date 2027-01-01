(function () {
  const THEME_KEY = "connectionouob-theme";
  const LANG_KEY = "connectionouob-lang";
  const TAB_KEY = "connectionouob-tab";

  const I18N = {
    "zh-Hant": {
      skip: "跳到主要內容",
      navLabel: "專案分類",
      openMenu: "開啟選單",
      closeMenu: "關閉選單",
      themeToDark: "切換至暗色模式",
      themeToLight: "切換至亮色模式",
      langSwitch: "Switch to English",
      tabPersonal: "個人專案",
      tabClassics: "經典圖譜",
      tabTools: "工具與研究",
      tabCompetition: "競賽作品",
      tabLinks: "外部連結",
      demo: "Demo",
      privateSource: "原始碼不公開",
      footer: "ConnectionOuOb · GitHub Pages",
      descFlutterMol: "以 Flutter 打造的蛋白質／分子結構 3D 檢視器。",
      descResume: "以 Flutter 自動化生成履歷的工具。",
      descProtein: "蛋白質結構分析與互動代理應用。",
      descProfile: "GitHub Profile Card 產生器，支援語言圖示與統計。",
      descBlank: "基於 Golang 後端與 Flutter 前端的應用開發骨架。",
      descVideo: "基於 FFmpeg 的影片剪輯 GUI 工具。",
      descZhuangzi: "莊子篇章互動圖譜導覽。",
      descYiFang: "易經方陣互動視覺化。",
      descLaozi: "老子道德經全文圖譜導覽。",
      descAnalects: "論語篇章結構互動地圖。",
      descMencius: "孟子思想篇章圖譜。",
      descTea: "茶文化與易經卦象的互動體驗。",
      descClassifier: "NLP 文字分類器實驗專案。",
      descScan: "Ubuntu 伺服器安全掃描與防護工具。",
      descTranslate: "基於 NLLB-200 的 FastAPI 翻譯服務。",
      descRandom: "LLM tokenizer 隨機字串偵測研究。",
      descPdf: "輕量 PDF 檢視器。",
      descFx: "匯率查詢機器人。",
      descGrpc: "Golang 與 Python 之間的 gRPC 通訊範例。",
      descNotes: "個人學習筆記與知識分享。",
      descNthu: "清大 Campus as a Living Lab (CLL) 競賽作品 — 課程探索與規劃工具。",
      linkCoffee: "支持開源與創作",
      linkConga: "AI 相關開源組織",
      linkLab: "陽明交大實驗室組織",
      linkEsports: "陽明交大電競社",
      linkEsportsDesc: "NYCU Esports 官方部落格",
      linkTce: "委託教材與教學資源",
      panels: {
        personal: { eyebrow: "Projects", title: "個人專案", desc: "分子視覺化、履歷生成、蛋白質代理等原創應用與工具。" },
        classics: { eyebrow: "Classics", title: "經典圖譜", desc: "以互動圖譜呈現中國古典文獻：莊子、論語、道德經等。" },
        tools: { eyebrow: "Research", title: "工具與研究", desc: "NLP、伺服器掃描、翻譯服務與實驗性開源專案。" },
        competition: { eyebrow: "Competition", title: "競賽作品", desc: "校園競賽與黑客松參賽作品。" },
        links: { eyebrow: "Connect", title: "外部連結", desc: "GitHub、組織、贊助與相關社群資源。" },
      },
    },
    en: {
      skip: "Skip to main content",
      navLabel: "Project categories",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      langSwitch: "切換至繁體中文",
      tabPersonal: "Personal",
      tabClassics: "Classics",
      tabTools: "Tools & research",
      tabCompetition: "Competition",
      tabLinks: "Links",
      demo: "Demo",
      privateSource: "Source not public",
      footer: "ConnectionOuOb · GitHub Pages",
      descFlutterMol: "A Flutter 3D viewer for protein and molecular structures.",
      descResume: "A Flutter tool that generates resumes automatically.",
      descProtein: "Protein structure analysis and an interactive agent app.",
      descProfile: "GitHub profile card generator with language icons and stats.",
      descBlank: "An app skeleton with a Golang backend and Flutter frontend.",
      descVideo: "An FFmpeg-based video editing GUI.",
      descZhuangzi: "Interactive map of the Zhuangzi chapters.",
      descYiFang: "Interactive visualization of the Yi Jing square.",
      descLaozi: "Full-text map of the Dao De Jing.",
      descAnalects: "Interactive map of the Analects structure.",
      descMencius: "Chapter map of Mencius.",
      descTea: "Interactive tea culture and hexagram experience.",
      descClassifier: "NLP text classifier experiments.",
      descScan: "Ubuntu server scanning and hardening tools.",
      descTranslate: "FastAPI translation service based on NLLB-200.",
      descRandom: "Research on detecting random strings in LLM tokenizers.",
      descPdf: "A lightweight PDF viewer.",
      descFx: "Exchange-rate query bot.",
      descGrpc: "gRPC example between Golang and Python.",
      descNotes: "Personal study notes.",
      descNthu: "NTHU Campus as a Living Lab entry for course search and planning.",
      linkCoffee: "Support open source and creative work",
      linkConga: "Open-source organization for AI projects",
      linkLab: "NYCU laboratory organization",
      linkEsports: "NYCU Esports Club",
      linkEsportsDesc: "Official NYCU Esports blog",
      linkTce: "Commissioned teaching materials",
      panels: {
        personal: { eyebrow: "Projects", title: "Personal projects", desc: "Original apps for molecular visualization, resume generation, and protein tools." },
        classics: { eyebrow: "Classics", title: "Classical text maps", desc: "Interactive maps of Zhuangzi, the Analects, the Dao De Jing, and related texts." },
        tools: { eyebrow: "Research", title: "Tools and research", desc: "NLP, server scanning, translation services, and experimental open-source projects." },
        competition: { eyebrow: "Competition", title: "Competition work", desc: "Campus contest and hackathon entries." },
        links: { eyebrow: "Connect", title: "External links", desc: "GitHub, organizations, sponsorship, and related communities." },
      },
    },
  };

  const root = document.documentElement;
  const tabs = Array.from(document.querySelectorAll(".nav-tab"));
  const panels = Array.from(document.querySelectorAll(".tab-panel"));
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");
  const headerTitle = document.getElementById("panel-title");
  const headerDesc = document.getElementById("panel-desc");
  const headerEyebrow = document.getElementById("panel-eyebrow");

  function storageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* private mode */
    }
  }

  function currentLang() {
    return root.lang === "en" ? "en" : "zh-Hant";
  }

  function dict() {
    return I18N[currentLang()];
  }

  function applyLang(lang) {
    const next = lang === "en" ? "en" : "zh-Hant";
    root.lang = next;
    storageSet(LANG_KEY, next);
    const t = I18N[next];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && t[key]) el.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && t[key]) el.setAttribute("aria-label", t[key]);
    });
    const navEl = document.getElementById("site-nav");
    if (navEl) navEl.setAttribute("aria-label", t.navLabel);
    if (langToggle) {
      langToggle.textContent = next === "en" ? "中文" : "EN";
      langToggle.setAttribute("aria-label", t.langSwitch);
    }
    const active = tabs.find((tab) => tab.classList.contains("is-active"));
    if (active) updateHeader(active.dataset.tab);
    updateThemeLabel();
    updateMenuLabel();
  }

  function preferredTheme() {
    const stored = storageGet(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function updateThemeLabel() {
    if (!themeToggle) return;
    const dark = root.dataset.theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeToggle.setAttribute("aria-label", dark ? dict().themeToLight : dict().themeToDark);
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    storageSet(THEME_KEY, theme);
    updateThemeLabel();
  }

  function updateHeader(tabId) {
    const meta = dict().panels[tabId];
    if (!meta) return;
    if (headerEyebrow) headerEyebrow.textContent = meta.eyebrow;
    if (headerTitle) headerTitle.textContent = meta.title;
    if (headerDesc) headerDesc.textContent = meta.desc;
  }

  function closeMenu() {
    nav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    updateMenuLabel();
  }

  function updateMenuLabel() {
    if (!menuToggle) return;
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", open ? dict().closeMenu : dict().openMenu);
  }

  function activateTab(tabId, focusTab) {
    if (!dict().panels[tabId]) return;
    tabs.forEach((tab) => {
      const active = tab.dataset.tab === tabId;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focusTab) tab.focus();
    });
    panels.forEach((panel) => {
      const active = panel.dataset.panel === tabId;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
    updateHeader(tabId);
    storageSet(TAB_KEY, tabId);
    if (history.replaceState) {
      history.replaceState(null, "", "#" + tabId);
    }
    closeMenu();
  }

  const storedLang = storageGet(LANG_KEY);
  applyLang(storedLang === "en" ? "en" : "zh-Hant");
  applyTheme(preferredTheme());

  const hashTab = (location.hash || "").replace("#", "");
  const savedTab = storageGet(TAB_KEY);
  activateTab(dict().panels[hashTab] ? hashTab : savedTab && dict().panels[savedTab] ? savedTab : "personal");

  themeToggle?.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  langToggle?.addEventListener("click", () => {
    applyLang(currentLang() === "en" ? "zh-Hant" : "en");
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab));
  });

  document.querySelector(".site-nav__inner")?.addEventListener("keydown", (event) => {
    const current = tabs.indexOf(document.activeElement);
    if (current < 0) return;
    let next = current;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (current + 1) % tabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    activateTab(tabs[next].dataset.tab, true);
  });

  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    nav?.classList.toggle("is-open", !open);
    updateMenuLabel();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    if (!storageGet(THEME_KEY)) applyTheme(event.matches ? "dark" : "light");
  });
})();
