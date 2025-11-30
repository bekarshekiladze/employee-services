import { getData } from "./js/utils/getData.js";

// init switchers
import "./js/switchers/switchView.js";
import "./js/switchers/switchForm.js";
import { initiateBasicForm } from "./js/simpleSearch.js";
import { renderEmployees } from "./js/employees/renderEmployees.js";

const employees = await getData("assets/data/employees.json");

// render employees
renderEmployees(employees);

// init basic form
initiateBasicForm(employees);
