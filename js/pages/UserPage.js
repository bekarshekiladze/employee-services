import { backdrop } from "../components/backDrop.js";
import { Header } from "../components/header/header.js";
import { SideBar } from "../components/sideBar.js";
import { UserDetails } from "../components/userDetails/UserDetails.js";
const root = document.getElementById("root");

export const UserPage = () => {
  const container = document.createElement("div");
  container.className = "container";

  const header = Header();
  const sideBar = SideBar();
  const userDetails = UserDetails();

  container.append(backdrop);
  container.append(sideBar.element, header.element, userDetails.element);

  root.append(container);
  header.init();
  sideBar.init();
};
