(() => {
  const root = document.documentElement;
  const systemDark = matchMedia("(prefers-color-scheme: dark)");

  const applyTheme = () => {
    root.dataset.theme = localStorage.getItem("theme") ?? (systemDark.matches ? "dark" : "light");
  };

  applyTheme();
  systemDark.addEventListener("change", applyTheme);
  // Prerendered and back/forward-cached pages miss toggles made on another page.
  addEventListener("storage", applyTheme);
  addEventListener("pageshow", applyTheme);

  document.addEventListener("click", (event) => {
    if (!event.target.closest("#theme-toggle")) return;
    localStorage.setItem("theme", root.dataset.theme === "dark" ? "light" : "dark");
    applyTheme();
  });
})();
