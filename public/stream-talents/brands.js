const partnerDialog = document.querySelector(".brand-partner-dialog");

if (partnerDialog) {
  const brief = partnerDialog.querySelector("textarea");
  const status = partnerDialog.querySelector("[data-partner-status]");

  document.querySelectorAll("[data-partner-open]").forEach((button) => {
    button.addEventListener("click", () => {
      status.textContent = "";
      partnerDialog.showModal();
    });
  });

  partnerDialog
    .querySelector("[data-partner-copy]")
    .addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(brief.value);
        status.textContent = status.dataset.success;
      } catch {
        brief.focus();
        brief.select();
        status.textContent = status.dataset.fallback;
      }
    });
}
