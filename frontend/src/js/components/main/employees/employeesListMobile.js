import { mobileListTemplate } from "./templates/mobileListTemplate.js";

export const renderEmployeesListMobile = (employees) => {
  const list = document.querySelector(".employees-mobile .employees-list");
  const fragment = document.createDocumentFragment();
  const countEl = document.querySelector(".employees-mobile  .count");

  try {
    employees.forEach((employee) => {
      const card = mobileListTemplate();

      card.dataset.id = employee._id;

      card.querySelector(".employee .img").src = employee.user_avatar;
      card.querySelector(".employee .img").alt = employee.first_name;
      card.querySelector(
        ".username"
      ).textContent = `${employee.first_name} ${employee.last_name}`;
      card.querySelector(".department-name").textContent = employee.department;

      fragment.append(card);
    });

    countEl.textContent = employees.length;
    list.innerHTML = "";
    list.append(fragment);
  } catch (error) {
    list.innerHTML = `<p>Error loading employees: ${error.message}</p>`;
  }
};
