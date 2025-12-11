import { addListener } from "../../../utils/eventListenerCleaner.js";

export const switchForm = () => {
  const searchPanel = document.querySelector(
    ".search-section .search-tabs"
  ) as HTMLElement;
  const basicForm = document.querySelector(
    ".search-section .simple-search"
  ) as HTMLElement;
  const advancedForm = document.querySelector(
    ".search-section .advanced-search"
  ) as HTMLElement;

  if (!searchPanel || !basicForm || !advancedForm) return;

  addListener(searchPanel, "click", (event) => {
    const tab = (event.target as Element).closest(".search-tab");

    if (!tab) return;

    const tabs = (event.currentTarget as Element).querySelectorAll(
      ".search-tab"
    );

    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const basicActive = tab.classList.contains("basic-search-tab");

    basicForm.classList.toggle("active", basicActive);
    advancedForm.classList.toggle("active", !basicActive);
  });
};
