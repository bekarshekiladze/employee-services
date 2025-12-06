import Router from "../Router.js";

export const isAuth = () => {
  return (
    sessionStorage.getItem("auth") === "true" ||
    localStorage.getItem("auth") === "true"
  );
};

export const logIn = (isSaved: boolean = false) => {
  isSaved
    ? localStorage.setItem("auth", "true")
    : sessionStorage.setItem("auth", "true");
};

export const logOut = () => {
  localStorage.removeItem("auth");
  sessionStorage.removeItem("auth");
  Router.resolve();
};
