import { addListener } from "../../utils/eventListenerCleaner.js";
// @ts-ignore
import { renderEmployees } from "./employees/renderEmployees.js";
export const initiateBasicForm = (employees) => {
    const basicForm = document.querySelector(".simple-search");
    if (!basicForm)
        return;
    addListener(basicForm, "submit", (e) => {
        e.preventDefault();
        const inputElement = basicForm.querySelector(".simple-search-input");
        if (!inputElement)
            return;
        const keyword = inputElement.value.trim();
        const filteredEmployees = employees.filter((employee) => {
            const { _id: id, first_name: firstName, last_name: lastName } = employee;
            const fullName = `${firstName} ${lastName}`;
            const lowerCaseKeyword = keyword.toLowerCase();
            return (id.includes(keyword) ||
                firstName.toLowerCase().includes(lowerCaseKeyword) ||
                lastName.toLowerCase().includes(lowerCaseKeyword) ||
                fullName.toLowerCase().includes(lowerCaseKeyword));
        });
        renderEmployees(filteredEmployees);
    });
};
//# sourceMappingURL=simpleSearch.js.map