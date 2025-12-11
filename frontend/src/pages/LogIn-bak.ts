import { LoginComponent } from "../components/LoginComponent.js";
import { clearRoot } from "../utils/clearRoot.js";
import { removeAllListeners } from "../utils/eventListenerCleaner.js";

export const LogIn = () => {
  const root = document.getElementById("root");
  if (root) {
    const logIn = LoginComponent();

    clearRoot();
    root.append(logIn.element);

    removeAllListeners();
    // component initialization
    logIn.init();
  }
};
