import { renderEmployeesGrid } from "./employeesGrid.js";
import { renderEmployeesList } from "./employeesList.js";
import { renderEmployeesListMobile } from "./employeesListMobile.js";
export const renderEmployees = (employees) => {
    renderEmployeesGrid(employees);
    renderEmployeesList(employees);
    renderEmployeesListMobile(employees);
};
//# sourceMappingURL=renderEmployees.js.map