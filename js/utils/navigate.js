import Router from "../Router.js";

export const navigateTo = (path) => {
  return () => Router.navigate(path);
};
