// Runs before the page is drawn, so dark mode doesn't flash white first.
export const themeScript = `(function () {
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  document.documentElement.dataset.theme = saved === "dark" ? "dark" : "light";
})();`;
