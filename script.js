/* Language (EN / KR) & Theme (Light / Dark) controls */

function applyLang(lang, updateUrl = true) {
  const normalized = lang === "ko" ? "ko" : "en";
  document.body.setAttribute("data-lang", normalized);
  document.documentElement.setAttribute("lang", normalized);
  document.title =
    normalized === "ko"
      ? "한서진 (Seo Jin Hahn) — HCI & Human-Centered AI"
      : "Seo Jin Hahn — HCI & Human-Centered AI";

  const langBtn = document.getElementById("langToggleBtn");
  if (langBtn) {
    langBtn.textContent = normalized === "en" ? "KR" : "EN";
    langBtn.setAttribute(
      "aria-label",
      normalized === "en" ? "한국어로 전환" : "Switch to English"
    );
  }

  try {
    localStorage.setItem("site-lang", normalized);
  } catch (e) {}

  if (updateUrl && window.history && window.history.replaceState) {
    const url = new URL(window.location.href);
    if (normalized === "ko") {
      url.searchParams.set("lang", "ko");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState({}, "", url.toString());
  }
}

function toggleLang() {
  const current = document.body.getAttribute("data-lang") || "en";
  applyLang(current === "en" ? "ko" : "en", true);
}

function applyTheme(theme) {
  const normalized = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", normalized);

  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");
  if (sunIcon && moonIcon) {
    sunIcon.style.display = normalized === "dark" ? "block" : "none";
    moonIcon.style.display = normalized === "dark" ? "none" : "block";
  }

  try {
    localStorage.setItem("site-theme", normalized);
  } catch (e) {}
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "dark" ? "light" : "dark");
}

(function init() {
  // 1. Initialize Theme (URL ?theme=dark|light > localStorage > editorial light)
  const params = new URLSearchParams(window.location.search);
  const queryTheme = params.get("theme");
  if (queryTheme === "dark" || queryTheme === "light") {
    applyTheme(queryTheme);
  } else {
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem("site-theme");
    } catch (e) {}
    applyTheme(savedTheme === "dark" ? "dark" : "light");
  }

  // 2. Initialize Language (URL ?lang=ko > localStorage > default en)
  const queryLang = params.get("lang");
  if (queryLang === "ko" || queryLang === "en") {
    applyLang(queryLang, false);
    return;
  }
  try {
    const savedLang = localStorage.getItem("site-lang");
    if (savedLang === "ko" || savedLang === "en") {
      applyLang(savedLang, false);
      return;
    }
  } catch (e) {}
  applyLang("en", false);
})();
