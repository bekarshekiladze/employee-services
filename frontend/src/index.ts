// @ts-ignore
import Router from "./js/Router.js";
// @ts-ignore
import { Home } from "./js/pages/home.js";
// @ts-ignore
import { UserPage } from "./js/pages/UserPage.js";

const root = document.getElementById("root");
const clearRoot = () => {
  if (root) {
    root.innerHTML = "";
  }
};

Router.add("/", () => {
  clearRoot();
  Home();
});
Router.add("/user/:id", (params: { id: string }) => {
  clearRoot();
  // root.innerHTML = `<h1>User ID: ${params.id} <a href="/">go back</a></h1>`;
  UserPage(params.id);
});

Router.setNotFound(() => {
  clearRoot();
  if (root)
    root.innerHTML = `<h1>404 - Not Found: </h1><a href='/'>Go Home</a>`;
});

window.addEventListener("DOMContentLoaded", () => Router.init());
