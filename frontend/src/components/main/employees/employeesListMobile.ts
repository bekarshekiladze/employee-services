import { Employee } from "../../../types/employee.js";
import { avatar } from "../../../utils/assetLoader.js";
import { mobileListTemplate } from "./templates/mobileListTemplate.js";

export const renderEmployeesListMobile = (employees: Employee[]) => {
  const list = document.querySelector(".employees-mobile .employees-list");
  const fragment = document.createDocumentFragment();
  const countEl = document.querySelector(".employees-mobile  .count");

  try {
    if (!list || !countEl) {
      throw new Error("Required DOM elements not found");
    }

    employees.forEach((employee) => {
      const card = mobileListTemplate() as HTMLElement;

      if (!card) return;

      card.dataset.id = employee._id;

      const imgElementWrapper = card.querySelector(
        ".employee-img-wrapper"
      ) as HTMLElement;
      if (employee.isRemoteWork && imgElementWrapper)
        imgElementWrapper.classList.add("remote");

      const imgElement = card.querySelector(
        ".employee .img"
      ) as HTMLImageElement;
      const usernameElement = card.querySelector(".username");
      const departmentElement = card.querySelector(".department-name");

      if (imgElement) {
        imgElement.src = avatar(employee.user_avatar);
        imgElement.alt = employee.first_name;
      }

      if (usernameElement) {
        usernameElement.textContent = `${employee.first_name} ${employee.last_name}`;
      }

      if (departmentElement) {
        departmentElement.textContent = employee.department;
      }

      fragment.append(card);
    });

    countEl.textContent = employees.length.toString();
    list.innerHTML = "";
    list.append(fragment);
  } catch (error) {
    if (list) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      list.innerHTML = `<p>Error loading employees: ${errorMessage}</p>`;
    }
  }
};
