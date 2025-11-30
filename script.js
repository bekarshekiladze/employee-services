import { renderEmployeesGrid } from "./js/employees/employeesGrid.js";
import { renderEmployeesList } from "./js/employees/employeesList.js";
import { renderEmployeesListMobile } from "./js/employees/employeesListMobile.js";

import { getData } from "./js/utils/getData.js";

import "./js/switchers/switchView.js";
import "./js/switchers/switchForm.js";

const employees = await getData("assets/data/employees.json");

renderEmployeesGrid(employees);
renderEmployeesList(employees);
renderEmployeesListMobile(employees);
