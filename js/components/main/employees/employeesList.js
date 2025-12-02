import { listTemplate } from "./templates/listTemplate.js";

export const renderEmployeesList = (employees) => {
  const table = document.querySelector(".employees-table");
  const list = document.querySelector(".employees-list-desktop");
  const fragment = document.createDocumentFragment();

  try {
    employees.forEach((employee) => {
      const card = listTemplate();

      card.dataset.id = employee._id;

      card.querySelector(".employee-img .img").src = employee.user_avatar;
      card.querySelector(".employee-img .img").alt = employee.first_name;
      card.querySelector(
        ".employee-name"
      ).textContent = `${employee.first_name} ${employee.last_name}`;
      card.querySelector(".employee-department").textContent =
        employee.department;
      card.querySelector(".employee-room").textContent = employee.room;

      fragment.append(card);
    });

    list.innerHTML = "";
    list.append(fragment);
  } catch (error) {
    table.innerHTML = `<p>Error loading employees: ${error.message}</p>`;
  }
};
