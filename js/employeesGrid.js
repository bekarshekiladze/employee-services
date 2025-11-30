import { getData } from "./utils/getData.js";

const grid = document.querySelector(".employee-grid");
const fragment = document.createDocumentFragment();
const template = document.getElementById("grid-employee-template");

try {
  const employees = await getData("./assets/data/employees.json");

  employees.forEach((employee) => {
    const clone = template.content.cloneNode(true);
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
