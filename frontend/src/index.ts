import Router from "./Router.js";
import { Home } from "./pages/Home-bak.js";
import { LogIn } from "./pages/LogIn-bak.js";
import { Settings } from "./pages/Settings-bak.js";
import { UserPage } from "./pages/UserPage-bak.js";
import { clearRoot } from "./utils/clearRoot.js";
import { removeAllListeners } from "./utils/eventListenerCleaner.js";

removeAllListeners();
const root = document.getElementById("root");

Router.add("/", Home, true);
Router.add("/settings", Settings, true);
Router.add(
  "/user/:id",
  (params) => {
    UserPage(params.id);
  },
  true
);

Router.add("/sign-in", LogIn, false);

Router.setNotFound(() => {
  clearRoot();
  if (root)
    root.innerHTML = `<h1>404 - Not Found: </h1><a href='/'>Go Home</a>`;
});

window.addEventListener("DOMContentLoaded", () => Router.init());
