import { backdrop } from "../components/backdrop.js";
import { Header } from "../components/header/Header.js";
import { SideBar } from "../components/SideBar.js";
import { UserDetails } from "../components/userDetails/UserDetails.js";
import { clearRoot } from "../utils/clearRoot.js";
const root = document.getElementById("root");
export const UserPage = async (userId) => {
    const container = document.createElement("div");
    container.className = "container";
    const header = Header();
    const sideBar = SideBar();
    const userDetails = await UserDetails(userId);
    container.append(backdrop);
    container.append(sideBar.element, header.element, userDetails.element);
    clearRoot();
    if (root)
        root.append(container);
    header.init();
    sideBar.init();
    userDetails.init();
};
//# sourceMappingURL=UserPage.js.map