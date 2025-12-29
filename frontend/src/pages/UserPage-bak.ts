import { backdrop } from "../components/backdrop-bak.js";
import { Header } from "../components/Header/Header-bak.js";
import { SideBar } from "../components/SideBar-bak.js";
import { UserDetails } from "../components/userDetails/UserDetails.js";
import { clearRoot } from "../utils/clearRoot.js";
import { removeAllListeners } from "../utils/eventListenerCleaner.js";

export const UserPage = async (userId: string) => {
  const root = document.getElementById("root");
  const container = document.createElement("div");
  container.className = "container";

  const header = Header();
  const sideBar = SideBar();
  const userDetails = await UserDetails(userId);

  container.append(backdrop);
  container.append(sideBar.element, header.element, userDetails.element);

  clearRoot();
  if (root) root.append(container);

  removeAllListeners();
  // component initializers
  header.init();
  sideBar.init();
  userDetails.init();
};
