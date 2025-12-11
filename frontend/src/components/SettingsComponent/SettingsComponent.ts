import { Employee } from "../../../types/employee";
import { getEmployees } from "../main/employees/getEmployees";
import { singleSettingTemplate } from "./singleSettingTemplate";

export const SettingsComponent = async () => {
  const employees: Employee[] = await getEmployees();

  const element = document.createElement("section");
  element.className = "section settings-section";
  element.innerHTML = `<div class="center settings-center">
    <div class="section-header settings-header">
      <h2 class="title">roles & permissions</h2>
    </div>
    <table class=settings-table>
        <thead>
          <tr>
            <th>
              <form class="user-filter-form">
                <input type="search" name="filter" class="filter" placeholder="Type to search"/>
              </form>
            </th>
            <th><h4>Address book role</h4></th>
            <th><h4>Vacation role</h4></th>
            <th><h4>Admin</h4></th>
          </tr>
        </thead>
        <tbody class="employees-rows">
          
        </tbody>
      </table>
  </div>`;
  const init = () => {
    const tbody = element.querySelector(".employees-rows");

    if (tbody) {
      tbody.innerHTML = "";
      employees.forEach((e) => {
        const template = singleSettingTemplate(e);
        if (template) tbody.append(template);
      });
    }
  };

  return { element, init };
};
