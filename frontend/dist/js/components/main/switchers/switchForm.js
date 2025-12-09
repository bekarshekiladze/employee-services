import { addListener } from "../../../utils/eventListenerCleaner.js";
export const switchForm = () => {
    const searchPanel = document.querySelector(".search-section .search-tabs");
    const basicForm = document.querySelector(".search-section .simple-search");
    const advancedForm = document.querySelector(".search-section .advanced-search");
    if (!searchPanel || !basicForm || !advancedForm)
        return;
    addListener(searchPanel, "click", (event) => {
        const tab = event.target.closest(".search-tab");
        if (!tab)
            return;
        const tabs = event.currentTarget.querySelectorAll(".search-tab");
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const basicActive = tab.classList.contains("basic-search-tab");
        basicForm.classList.toggle("active", basicActive);
        advancedForm.classList.toggle("active", !basicActive);
    });
};
//# sourceMappingURL=switchForm.js.map