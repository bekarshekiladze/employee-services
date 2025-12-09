import { notFoundCreator } from "./notFound.js";
import { gridTemplate } from "./templates/gridTemplate.js";
const notFound = notFoundCreator();
export const renderEmployeesGrid = (employees) => {
    const grid = document.querySelector(".employee-grid");
    const fragment = document.createDocumentFragment();
    const countEl = document.querySelector(".employees-section  .count");
    if (countEl)
        countEl.textContent = employees.length.toString();
    if (grid)
        grid.innerHTML = "";
    if (employees.length === 0) {
        notFound.render();
        return;
    }
    else {
        notFound.reset();
    }
    try {
        employees.forEach((employee) => {
            const card = gridTemplate();
            if (!card)
                return;
            card.dataset.id = employee._id;
            const avatarImgContainer = card.querySelector(".avatar-img-wrapper");
            if (employee.isRemoteWork && avatarImgContainer)
                avatarImgContainer.classList.add("remote");
            const avatarImg = card.querySelector(".avatar .img");
            if (avatarImg) {
                avatarImg.src = employee.user_avatar;
                avatarImg.alt = employee.first_name;
            }
            const nameEl = card.querySelector(".name");
            if (nameEl)
                nameEl.textContent = `${employee.first_name} ${employee.last_name}`;
            const departmentEl = card.querySelector(".department");
            if (departmentEl)
                departmentEl.textContent = employee.department;
            const roomEl = card.querySelector(".room");
            if (roomEl)
                roomEl.textContent = employee.room;
            fragment.append(card);
        });
        if (grid) {
            grid.append(fragment);
        }
    }
    catch (error) {
        if (grid) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            grid.innerHTML = `<p>Error loading employees: ${errorMessage}</p>`;
        }
    }
};
//# sourceMappingURL=employeesGrid.js.map