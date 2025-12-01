import { listTemplate } from "./templates/listTemplate.js";

export const renderEmployeesList = (employees) => {
  const table = document.querySelector(".employees-table");
  const list = document.querySelector(".employees-list-desktop");
  const fragment = document.createDocumentFragment();

  try {
    employees.forEach((employee) => {
      const clone = listTemplate();
      clone.querySelector(".employee-img .img").src = employee.user_avatar;
      clone.querySelector(".employee-img .img").alt = employee.first_name;
      clone.querySelector(
        ".employee-name"
      ).textContent = `${employee.first_name} ${employee.last_name}`;
      clone.querySelector(".employee-department").textContent =
        employee.department;
      clone.querySelector(".employee-room").textContent = employee.room;

      fragment.append(clone);
    });

    list.innerHTML = "";
    list.append(fragment);
  } catch (error) {
    table.innerHTML = `<p>Error loading employees: ${error.message}</p>`;
  }
};
