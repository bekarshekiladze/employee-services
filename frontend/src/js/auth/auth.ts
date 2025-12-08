import Router from "../Router.js";
import { Employee } from "../types/employee.js";

const SIGNIN_URL = "http://localhost:3000/sign-in";

export const isAuth = () => {
  return (
    !!sessionStorage.getItem("currentUser") ||
    !!localStorage.getItem("currentUser")
  );
};

export const storeUser = (user: Employee, isSaved: boolean = false) => {
  const storage = isSaved ? localStorage : sessionStorage;
  storage.setItem("currentUser", JSON.stringify(user));
};

export const logOut = () => {
  localStorage.removeItem("currentUser");
  sessionStorage.removeItem("currentUser");
  Router.resolve();
};

export const logIn = async (
  { username, password }: { username: string; password: string },
  rememberMe = false
) => {
  try {
    const response = await fetch(SIGNIN_URL, {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      logOut();
      return null;
    }

    const { message, user } = await response.json();
    console.log(user);

    storeUser(user, rememberMe);
    Router.navigate("/");
    return message;
  } catch (error) {
    logOut();
    return null;
  }
};
