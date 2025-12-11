import { Employee } from "../../../../types/employee.js";
import { renderEmployeesGrid } from "./employeesGrid.js";
import { renderEmployeesList } from "./employeesList.js";
import { renderEmployeesListMobile } from "./employeesListMobile.js";

export const renderEmployees = (employees: Employee[]) => {
  renderEmployeesGrid(employees);
  renderEmployeesList(employees);
  renderEmployeesListMobile(employees);
};
