import Router from "./js/Router.js";
import { UserPage } from "./js/pages/UserPage.js";
// import { Home } from "./js/pages/home.js";

const root = document.getElementById("root");
const clearRoot = () => (root.innerHTML = "");

Router.add("/", () => {
  clearRoot();
  // Home();
  UserPage();
});
Router.add("/user/:id", (params) => {
  clearRoot();
  root.innerHTML = `<h1>User ID: ${params.id} <a href="/">go back</a></h1>`;
});

Router.setNotFound(() => {
  clearRoot();
  root.innerHTML = `<h1>404 - Not Found: </h1><a href='/'>Go Home</a>`;
});

window.addEventListener("DOMContentLoaded", () => Router.init());
