export const isAuth = () => {
    return (sessionStorage.getItem("auth") === "true" ||
        localStorage.getItem("auth") === "true");
};
export const logIn = (isSaved = false) => {
    isSaved
        ? localStorage.setItem("auth", "true")
        : sessionStorage.setItem("auth", "true");
};
export const logOut = () => {
    localStorage.removeItem("auth");
    sessionStorage.removeItem("auth");
};
//# sourceMappingURL=auth.js.map