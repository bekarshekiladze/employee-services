import { backdrop } from "../components/backdrop.js";
import { Header } from "../components/header/Header.js";
import { Main } from "../components/main/Main.js";
import { SideBar } from "../components/SideBar.js";
import { clearRoot } from "../utils/clearRoot.js";
const root = document.getElementById("root");
export const Home = () => {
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
    if (root)
        root.append(container);
    header.init();
    sideBar.init();
    main.init();
};
//# sourceMappingURL=Home.js.map