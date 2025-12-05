import { clearRoot } from "../utils/clearRoot.js";
const root = document.getElementById("root");
export const LogIn = () => {
    if (root) {
        clearRoot();
        root.innerHTML = "<h1>This is the Login Page babe</h1>";
    }
};
//# sourceMappingURL=LogIn.js.map