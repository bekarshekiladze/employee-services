import { API_BASE_URL } from "../config";
import { Employee } from "../types/employee";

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
};

export const logIn = async (
  { username, password }: { username: string; password: string },
  rememberMe = false
) => {
  try {
    const response = await fetch(`${API_BASE_URL}/sign-in`, {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      logOut();
      return null;
    }

    const { message, body: user } = await response.json();

    storeUser(user, rememberMe);
    return message;
  } catch (error) {
    logOut();
    return null;
  }
};
