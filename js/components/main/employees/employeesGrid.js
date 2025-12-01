import { notFoundCreator } from "./notFound.js";
import { gridTemplate } from "./templates/gridTemplate.js";



const notFound = notFoundCreator();

export const renderEmployeesGrid = (employees) => {
  const grid = document.querySelector(".employee-grid");
  const fragment = document.createDocumentFragment();
  const countEl = document.querySelector(".employees-section  .count");

  countEl.textContent = employees.length;
  grid.innerHTML = "";

  if (employees.length === 0) {
    notFound.render();
    return;
  } else {
    notFound.reset();
  }

  try {
    employees.forEach((employee) => {
      const clone = gridTemplate();

      clone.querySelector(".avatar .img").src = employee.user_avatar;
      clone.querySelector(".avatar .img").alt = employee.first_name;
      clone.querySelector(
        ".name"
      ).textContent = `${employee.first_name} ${employee.last_name}`;
      clone.querySelector(".department").textContent = employee.department;
      clone.querySelector(".room").textContent = employee.room;

      fragment.append(clone);
    });

    grid.append(fragment);
  } catch (error) {
    grid.innerHTML = `<p>Error loading employees: ${error.message}</p>`;
  }
};
