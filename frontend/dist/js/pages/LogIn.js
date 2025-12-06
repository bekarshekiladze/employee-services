import { LoginComponent } from "../components/LoginComponent.js";
import { clearRoot } from "../utils/clearRoot.js";
const root = document.getElementById("root");
export const LogIn = () => {
    if (root) {
        clearRoot();
        const logIn = LoginComponent();
        clearRoot();
        root.append(logIn.element);
    }
};
//# sourceMappingURL=LogIn.js.map