import { backdrop } from "../components/backdrop-bak.js";
import { Header } from "../components/Header/Header-bak.js";
import { Main } from "../components/main/Main-bak.js";
import { SideBar } from "../components/SideBar-bak.js";
import { clearRoot } from "../utils/clearRoot.js";
import { removeAllListeners } from "../utils/eventListenerCleaner.js";

export const Home = () => {
  const root = document.getElementById("root");
  const container = document.createElement("div");
  container.className = "container";

  const header = Header();
  const sideBar = SideBar();
  const main = Main();

  container.append(backdrop);
  container.append(sideBar.element);
  container.append(header.element);
  container.append(main.element);

  clearRoot();
  if (root) root.append(container);

  removeAllListeners();
  // Components Init
  header.init();
  sideBar.init();
  main.init();
};
