import { Employee } from "../../../types/employee.js";
import { avatar } from "../../../utils/assetLoader.js";
import { notFoundCreator } from "./notFound.js";
import { gridTemplate } from "./templates/gridTemplate.js";

export const renderEmployeesGrid = (employees: Employee[]) => {
  const notFound = notFoundCreator();
  const grid = document.querySelector(".employee-grid");
  const fragment = document.createDocumentFragment();
  const countEl = document.querySelector(".employees-section  .count");

  if (countEl) countEl.textContent = employees.length.toString();
  if (grid) grid.innerHTML = "";

  if (employees.length === 0) {
    notFound.render();
    return;
  } else {
    notFound.reset();
  }

  try {
    employees.forEach((employee) => {
      const card = gridTemplate() as HTMLElement;

      if (!card) return;

      card.dataset.id = employee._id;

      const avatarImgContainer = card.querySelector(
        ".avatar-img-wrapper"
      ) as HTMLElement;
      if (employee.isRemoteWork && avatarImgContainer)
        avatarImgContainer.classList.add("remote");

      const avatarImg = card.querySelector(".avatar .img") as HTMLImageElement;
      if (avatarImg) {
        avatarImg.src = avatar(employee.user_avatar);
        avatarImg.alt = employee.first_name;
      }
      const nameEl = card.querySelector(".name");
      if (nameEl)
        nameEl.textContent = `${employee.first_name} ${employee.last_name}`;
      const departmentEl = card.querySelector(".department");
      if (departmentEl) departmentEl.textContent = employee.department;
      const roomEl = card.querySelector(".room");
      if (roomEl) roomEl.textContent = employee.room;

      fragment.append(card);
    });

    if (grid) {
      grid.append(fragment);
    }
  } catch (error) {
    if (grid) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      grid.innerHTML = `<p>Error loading employees: ${errorMessage}</p>`;
    }
  }
};
