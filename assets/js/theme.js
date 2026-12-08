// FabLab ETSIT UPM - light/dark theme switch.
// Loaded in <head> (not deferred) so the theme is applied before first paint.
// Priority: ?theme=light|dark in the URL > saved choice > dark (brand default).
(function () {
  const STORAGE_KEY = "fablab-theme";
  const root = document.documentElement;

  function readSavedTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      // Private mode or blocked storage: the toggle still works for this visit.
    }
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme === "light" ? "light" : "dark");
  }

  const urlTheme = new URLSearchParams(window.location.search).get("theme");
  const initialTheme = urlTheme === "light" || urlTheme === "dark" ? urlTheme : readSavedTheme() || "dark";
  applyTheme(initialTheme);

  function syncToggleButtons() {
    const isLight = root.getAttribute("data-theme") === "light";
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.textContent = isLight ? "☾" : "☀";
      button.setAttribute("aria-pressed", String(isLight));
      button.setAttribute("title", button.dataset[isLight ? "labelDark" : "labelLight"] || "");
      button.setAttribute("aria-label", button.dataset[isLight ? "labelDark" : "labelLight"] || "");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncToggleButtons();
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const nextTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(nextTheme);
        saveTheme(nextTheme);
        syncToggleButtons();
      });
    });
  });
})();
