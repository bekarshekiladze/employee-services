import { getData } from "./utils/getData.js";

const list = document.querySelector(".employees-mobile .employees-list");
const fragment = document.createDocumentFragment();
const template = document.getElementById("employees-list-mobile");

try {
  const employees = await getData("./assets/data/employees.json");

  employees.forEach((employee) => {
    const clone = template.content.cloneNode(true);
    clone.querySelector(".employee .img").src = employee.user_avatar;
    clone.querySelector(".employee .img").alt = employee.first_name;
    clone.querySelector(
      ".username"
    ).textContent = `${employee.first_name} ${employee.last_name}`;
    clone.querySelector(".department-name").textContent =
      employee.department;
    // clone.querySelector(".employee-room").textContent = employee.room;

    fragment.append(clone);
  });

  list.append(fragment);
} catch (error) {
  list.innerHTML = `<p>Error loading employees: ${error.message}</p>`;
}
