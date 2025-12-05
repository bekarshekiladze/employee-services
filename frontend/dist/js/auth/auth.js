export const isAuth = () => {
    return sessionStorage.getItem("auth") === "true";
};
export const logIn = () => {
    sessionStorage.setItem("auth", "true");
};
export const logOut = () => {
    sessionStorage.removeItem("auth");
};
//# sourceMappingURL=auth.js.map