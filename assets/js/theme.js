/*! ----------------------------------------------------------------
   Dear Raihana Mam — Theme
   Persisted theme toggle (blush / navy) in localStorage.
   Inline critical script in index.html prevents FOUC.
   ------------------------------------------------------------------ */
(function () {
  const STORAGE_KEY = "dear-rahana-theme";
  const THEME_ATTR = "data-theme";
  const html = document.documentElement;
  const toggleBtn = document.querySelector('[data-action="toggle-theme"]');
  const toggleIcons = document.querySelectorAll('[data-theme-icon]');

  const themes = ["blush", "navy"];

  function getStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function setTheme(theme) {
    if (!themes.includes(theme)) theme = "blush";
    html.setAttribute(THEME_ATTR, theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      /* storage unavailable - ignore */
    }
    updateIcons(theme);
    dispatchThemeEvent(theme);
  }

  function updateIcons(theme) {
    toggleIcons.forEach((el) => {
      const forBlush = el.dataset.themeIcon === "blush";
      const forNavy = el.dataset.themeIcon === "navy";
      if (forBlush) el.style.display = theme === "blush" ? "inline" : "none";
      if (forNavy) el.style.display = theme === "navy" ? "inline" : "none";
    });
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-label", theme === "blush" ? "নেভি থিমে পরিবর্তন করুন" : "ব্লুশ থিমে ফিরে যান");
      toggleBtn.setAttribute("data-active-theme", theme);
    }
  }

  function dispatchThemeEvent(theme) {
    try {
      window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
    } catch (e) {
      /* ignore */
    }
  }

  function init() {
    const stored = getStoredTheme();
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored || (prefersDark ? "navy" : "blush");
    setTheme(initial);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = html.getAttribute(THEME_ATTR) || "blush";
        const next = current === "blush" ? "navy" : "blush";
        setTheme(next);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
