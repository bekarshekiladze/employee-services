export const renderEmployeesListMobile = (employees) => {
  const list = document.querySelector(".employees-mobile .employees-list");
  const fragment = document.createDocumentFragment();
  const template = document.getElementById("employees-list-mobile");
  const countEl = document.querySelector(".employees-mobile  .count");

  try {
    employees.forEach((employee) => {
      const clone = template.content.cloneNode(true);
      clone.querySelector(".employee .img").src = employee.user_avatar;
      clone.querySelector(".employee .img").alt = employee.first_name;
      clone.querySelector(
        ".username"
      ).textContent = `${employee.first_name} ${employee.last_name}`;
      clone.querySelector(".department-name").textContent = employee.department;

      fragment.append(clone);
    });

    countEl.textContent = employees.length;
    list.innerHTML = "";
    list.append(fragment);
  } catch (error) {
    list.innerHTML = `<p>Error loading employees: ${error.message}</p>`;
  }
};
