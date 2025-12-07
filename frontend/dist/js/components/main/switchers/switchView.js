import { addListener } from "../../../utils/eventListenerCleaner.js";
export const switchView = () => {
    const togglePanel = document.querySelector(".employees-section .view-type");
    const employeesGrid = document.querySelector(".employee-grid");
    const employeesList = document.querySelector(".employees-list");
    if (!togglePanel || !employeesGrid || !employeesList)
        return;
    addListener(togglePanel, "click", (event) => {
        const btn = event.target.closest(".view-toggle");
        if (!btn)
            return;
        const btns = event.currentTarget
            ? event.currentTarget.querySelectorAll(".view-toggle")
            : [];
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const gridActive = btn.classList.contains("grid-toggle");
        employeesGrid.classList.toggle("active", gridActive);
        employeesList.classList.toggle("active", !gridActive);
    });
};
//# sourceMappingURL=switchView.js.map