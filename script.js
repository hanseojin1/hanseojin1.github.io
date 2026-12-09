/* Light / Dark theme toggle */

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

(function initTheme() {
  const params = new URLSearchParams(window.location.search);
  const queryTheme = params.get("theme");
  if (queryTheme === "dark" || queryTheme === "light") {
    applyTheme(queryTheme);
    return;
  }
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("site-theme");
  } catch (e) {}
  applyTheme(savedTheme === "dark" ? "dark" : "light");
})();
