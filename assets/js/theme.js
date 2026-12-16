/**
 * Jungle Gambit — Adaptive System Light & Dark Mode Controller
 * Defaults to OS `prefers-color-scheme`, allows optional user override (system | light | dark),
 * and swaps Light/Dark app icons and real device screenshots seamlessly.
 */
(function () {
  const STORAGE_KEY = "jg_theme";
  const mql = window.matchMedia("(prefers-color-scheme: dark)");

  function getSaved() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === "light" || v === "dark" || v === "system") return v;
    } catch (_) {}
    return "system";
  }

  function resolveEffective(pref) {
    if (pref === "light" || pref === "dark") return pref;
    return mql.matches ? "dark" : "light";
  }

  function syncThemedMedia(effective) {
    document.querySelectorAll("[data-light-src][data-dark-src]").forEach((img) => {
      const next = effective === "dark" ? img.dataset.darkSrc : img.dataset.lightSrc;
      if (next && img.getAttribute("src") !== next) {
        img.setAttribute("src", next);
      }
    });
    const iconEl = document.getElementById("theme-toggle-icon");
    const btnEl = document.getElementById("theme-toggle-btn");
    const pref = getSaved();
    if (iconEl) {
      iconEl.textContent = pref === "system" ? (effective === "dark" ? "◐" : "◑") : (pref === "dark" ? "🌙" : "☀️");
    }
    if (btnEl) {
      btnEl.dataset.themePref = pref;
      btnEl.setAttribute("aria-label", `Theme: ${pref}`);
    }
  }

  function applyTheme(pref) {
    const root = document.documentElement;
    if (pref === "light" || pref === "dark") {
      root.setAttribute("data-theme", pref);
    } else {
      root.removeAttribute("data-theme");
    }
    const eff = resolveEffective(pref);
    root.dataset.effectiveTheme = eff;
    syncThemedMedia(eff);
    window.dispatchEvent(new CustomEvent("jg:themechange", { detail: { pref, effective: eff } }));
  }

  function cycleTheme() {
    const cur = getSaved();
    const order = ["system", "light", "dark"];
    const next = order[(order.indexOf(cur) + 1) % order.length];
    try { localStorage.setItem(STORAGE_KEY, next); } catch (_) {}
    applyTheme(next);
  }

  // Apply immediately on parse to avoid flash of wrong theme
  applyTheme(getSaved());

  mql.addEventListener("change", () => {
    if (getSaved() === "system") {
      applyTheme("system");
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(getSaved());
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.addEventListener("click", cycleTheme);
  });

  window.JGTheme = {
    getPref: getSaved,
    getEffective: () => resolveEffective(getSaved()),
    setPref: (p) => {
      try { localStorage.setItem(STORAGE_KEY, p); } catch (_) {}
      applyTheme(p);
    },
    syncMedia: () => syncThemedMedia(resolveEffective(getSaved())),
  };
})();
