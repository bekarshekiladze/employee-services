import Router from "./js/Router.js";
import { Home } from "./js/pages/Home.js";
import { LogIn } from "./js/pages/LogIn.js";
import { Settings } from "./js/pages/Settings.js";
import { UserPage } from "./js/pages/UserPage.js";
import { clearRoot } from "./js/utils/clearRoot.js";
import { removeAllListeners } from "./js/utils/eventListenerCleaner.js";

removeAllListeners();
const root = document.getElementById("root");

// Temporary settings page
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
