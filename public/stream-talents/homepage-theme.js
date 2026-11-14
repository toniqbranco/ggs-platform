(() => {
  const root = document.documentElement;
  const storageKey = "stream-talents-home-theme";

  try {
    if (localStorage.getItem(storageKey) === "light") {
      root.dataset.homeTheme = "light";
    }
  } catch {
    // The toggle still works for this page when browser storage is unavailable.
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".home-discover-menu a").forEach((link) => {
      link.addEventListener("click", () => {
        link.closest("details").open = false;
      });
    });

    const toggle = document.querySelector(".home-theme-toggle");
    if (!toggle) return;

    function setLightTheme(light) {
      root.dataset.homeTheme = light ? "light" : "dark";
      toggle.setAttribute("aria-pressed", String(light));
    }

    setLightTheme(root.dataset.homeTheme === "light");
    toggle.hidden = false;

    toggle.addEventListener("click", () => {
      const light = root.dataset.homeTheme !== "light";
      setLightTheme(light);
      try {
        localStorage.setItem(storageKey, root.dataset.homeTheme);
      } catch {
        // The current page already reflects the choice.
      }
    });
  });
})();
