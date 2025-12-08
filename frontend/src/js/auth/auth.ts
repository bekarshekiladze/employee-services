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

export const getStoredUser = (): Employee | null => {
  const userData =
    sessionStorage.getItem("currentUser") ||
    localStorage.getItem("currentUser");
  return userData ? JSON.parse(userData) : null;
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

    const { message, body: user } = await response.json();

    storeUser(user, rememberMe);
    Router.navigate("/");
    return message;
  } catch (error) {
    logOut();
    return null;
  }
};
