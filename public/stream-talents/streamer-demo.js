const demo = document.querySelector("[data-creator-demo]");

if (demo) {
  const buttons = demo.querySelectorAll("[data-demo-view]");
  const panels = demo.querySelectorAll(".demo-panel");

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      buttons.forEach((item, position) => {
        const active = position === index;
        item.setAttribute("aria-pressed", String(active));
        panels[position].hidden = !active;
      });
    });
  });
}
