const Router = {
  init: () => {
    document.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();

        const url = e.target.closest("a").getAttribute("href");
        Router.nav(url);
      });
    });

    window.addEventListener("popstate", (e) => {
      Router.nav(e.state.route, false);
    });
  },
  nav: (route, addToHistory = true) => {
    console.log(route);

    if (addToHistory) {
      history.pushState({ route }, "", route);
    }

    switch (route) {
      case "/":
        break;
      case "/user":
        break;
      default:
        return;
    }
  },
};

export default Router;
