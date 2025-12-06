import { isAuth } from "./auth/auth.js";

type RouteParams = Record<string, string>;
type RouteHandler = (() => void) | ((params: RouteParams) => void);
type Route = {
  path: string;
  handler: RouteHandler;
  protectedRoute: boolean;
};

interface RouterType {
  routes: Route[];
  isAuthenticated: boolean;
  notFound: (() => void) | null;
  add(path: string, handler: RouteHandler, protectedRoute: boolean): RouterType;
  setNotFound(handler: () => void): void;
  navigate(path: string): void;
  matchRoute(routePath: string, currentPath: string): RouteParams | null;
  resolve(): void;
  init(): void;
}

const Router: RouterType = {
  routes: [],
  isAuthenticated: isAuth(),
  notFound: null,
  add: function (path, handler, protectedRoute) {
    this.routes.push({ path, handler, protectedRoute });
    return this;
  },
  setNotFound: function (handler) {
    this.notFound = handler;
  },
  navigate: function (path) {
    if (window.location.pathname !== path) {
      history.pushState({}, "", path);
    }
    this.resolve();
  },
  matchRoute: function (routePath, currentPath) {
    const routeParts = routePath.split("/").filter(Boolean);
    const urlParts = currentPath.split("/").filter(Boolean);

    if (routeParts.length !== urlParts.length) return null;

    const params: RouteParams = {};

    for (let i = 0; i < routeParts.length; i += 1) {
      if (routeParts[i].startsWith(":")) {
        const key = routeParts[i].slice(1);
        params[key] = urlParts[i];
      } else if (routeParts[i] !== urlParts[i]) return null;
    }

    return params;
  },
  resolve: function () {
    let path = window.location.pathname;

    if (path !== "/" && path.endsWith("/")) {
      path = path.slice(0, -1);
      history.replaceState({}, "", path);
    }

    for (const route of this.routes) {
      const params = this.matchRoute(route.path, path);

      if (params !== null) {
        if (route.protectedRoute && !isAuth()) {
          this.navigate("/sign-in");
          return;
        }

        route.handler(params);
        return;
      }
    }

    if (this.notFound) this.notFound();
  },
  init: function () {
    document.addEventListener("click", (e) => {
      const a = (e.target as HTMLElement).closest(
        "a"
      ) as HTMLAnchorElement | null;
      if (!a) return;

      const href = a.getAttribute("href");
      if (!href || href.startsWith("http")) return;

      e.preventDefault();

      if (href === window.location.pathname) return;

      history.pushState({}, "", href);
      this.resolve();
    });

    window.addEventListener("popstate", () => this.resolve());

    this.resolve();
  },
};

export default Router;
