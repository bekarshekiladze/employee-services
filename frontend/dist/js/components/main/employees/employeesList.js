import { listTemplate } from "./templates/listTemplate.js";
export const renderEmployeesList = (employees) => {
    const table = document.querySelector(".employees-table");
    const list = document.querySelector(".employees-list-desktop");
    const fragment = document.createDocumentFragment();
    try {
        employees.forEach((employee) => {
            const card = listTemplate();
            if (employee.isRemoteWork)
                card.classList.add("remote");
            if (!card)
                return;
            card.dataset.id = employee._id;
            const imgContainer = card.querySelector(".employee-img");
            if (imgContainer && employee.isRemoteWork)
                imgContainer.classList.add("remote");
            const imgElement = card.querySelector(".employee-img .img");
            if (imgElement) {
                imgElement.src = employee.user_avatar;
                imgElement.alt = employee.first_name;
            }
            const nameElement = card.querySelector(".employee-name");
            if (nameElement) {
                nameElement.textContent = `${employee.first_name} ${employee.last_name}`;
            }
            const departmentElement = card.querySelector(".employee-department");
            if (departmentElement) {
                departmentElement.textContent = employee.department;
            }
            const roomElement = card.querySelector(".employee-room");
            if (roomElement) {
                roomElement.textContent = employee.room;
            }
            fragment.append(card);
        });
        if (list) {
            list.innerHTML = "";
            list.append(fragment);
        }
    }
    catch (error) {
        if (table) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            table.innerHTML = `<p>Error loading employees: ${errorMessage}</p>`;
        }
    }
};
//# sourceMappingURL=employeesList.js.map