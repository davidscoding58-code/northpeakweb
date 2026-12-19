(() => {
  "use strict";
  const select = document.getElementById("repair-type");
  const button = document.getElementById("preview-inquiry");
  const status = document.getElementById("inquiry-result");
  const allowed = new Set(Array.from(select.options).map(option => option.value).filter(Boolean));
  document.querySelectorAll("[data-category]").forEach(link => {
    link.addEventListener("click", () => {
      if (allowed.has(link.dataset.category)) {
        select.value = link.dataset.category;
        status.className = "";
        status.textContent = "Category chosen. Select Preview inquiry to see the local result.";
      }
    });
  });
  select.addEventListener("change", () => {
    status.className = "";
    status.textContent = "Ready to preview. Nothing has been submitted.";
  });
  button.addEventListener("click", () => {
    if (!allowed.has(select.value)) {
      status.className = "error";
      status.textContent = "Choose a repair category first. Nothing has been submitted.";
      select.focus();
      return;
    }
    status.className = "success";
    status.textContent = `Sample inquiry: ${select.value}. Nothing was sent, booked or saved.`;
  });
})();
