/*! ----------------------------------------------------------------
   Dear Raihana Mam — Theme
   Persisted theme toggle (blush / navy) in localStorage.
   ------------------------------------------------------------------ */
(function () {
  const STORAGE_KEY = "dear-rahana-theme";
  const THEME_ATTR = "data-theme";
  const html = document.documentElement;
  const toggleBtns = document.querySelectorAll('[data-action="toggle-theme"]');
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
      /* ignore */
    }
    updateUI(theme);
  }

  function updateUI(theme) {
    toggleIcons.forEach((el) => {
      const forBlush = el.dataset.themeIcon === "blush";
      const forNavy = el.dataset.themeIcon === "navy";
      if (forBlush) el.style.display = theme === "blush" ? "inline" : "none";
      if (forNavy) el.style.display = theme === "navy" ? "inline" : "none";
    });
    toggleBtns.forEach((btn) => {
      btn.setAttribute(
        "aria-label",
        theme === "blush" ? "ডার্ক নেভি থিমে যান — Switch to Navy theme" : "ব্লুশ থিমে ফিরে যান — Switch to Blush theme"
      );
      btn.setAttribute("aria-pressed", theme === "navy" ? "true" : "false");
    });
  }

  function init() {
    const stored = getStoredTheme();
    const initial = stored && themes.includes(stored) ? stored : "blush";
    setTheme(initial);

    toggleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = html.getAttribute(THEME_ATTR) || "blush";
        const next = current === "blush" ? "navy" : "blush";
        setTheme(next);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
