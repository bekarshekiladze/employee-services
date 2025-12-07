import { logOut } from "../auth/auth.js";
import Router from "../Router.js";
import { addListener } from "../utils/eventListenerCleaner.js";
import { backdrop } from "./backdrop.js";
export const SideBar = () => {
    const element = document.createElement("aside");
    element.className = "side-menu";
    element.id = "side-menu";
    element.innerHTML = `
          <!-- profile -->
          <div class="side-user-profile">
            <button class="avatar" >
              <img
                src="/assets/images/avatars/Luffy.webp"
                alt="Steve Cook"
                class="img"
              />
            </button>
            <h4 class="username">Steve Cook</h4>
            <a class="logout-btn">Sign out</a>
          </div>
          <!-- navbar -->
          <nav class="side-navbar">
            <a href="" class="side-nav-link active">address book</a>
          </nav>
          <!-- help -->
          <div class="side-menu-support">
            <button class="support-button" type="button">
              <img
                class="support-img"
                src="/assets/images/icons/info.svg"
                alt="info"
              />
              <span class="support-text">support</span>
            </button>
          </div>
        `;
    const init = () => {
        const logoutBtn = element.querySelector(".logout-btn");
        addListener(logoutBtn, "click", () => {
            logOut();
            Router.resolve();
        });
        const burgerBtnContainer = document.querySelector(".burger-menu");
        const avatar = document.querySelector(".side-user-profile");
        const burgerBtn = document.querySelector(".burger-btn");
        const sideBar = document.querySelector(".side-menu");
        const backDrop = document.querySelector(".backdrop");
        let menuOpen = false;
        const toggleMenu = (bool) => {
            menuOpen = bool !== undefined ? bool : !menuOpen;
            const els = [burgerBtn, sideBar, backDrop];
            for (const e of els) {
                if (!e)
                    continue;
                e.classList.toggle("open", menuOpen);
            }
        };
        if (burgerBtnContainer)
            addListener(burgerBtnContainer, "click", (e) => {
                toggleMenu();
            });
        if (backDrop)
            addListener(backdrop, "click", (e) => {
                toggleMenu();
            });
        if (sideBar)
            addListener(sideBar, "transitionend", () => {
                const mainElement = document.querySelector(".main");
                if (sideBar.classList.contains("open")) {
                    if (mainElement)
                        mainElement.style.overflow = "hidden";
                }
                else {
                    mainElement.style.overflow = "";
                }
            });
        if (avatar)
            addListener(avatar, "click", (e) => {
                if (e.target?.closest(".logout-btn"))
                    return;
                toggleMenu(false);
                Router.navigate("/user/d6d206e5-2ca4-443d-8404-dc05284e2d15");
            });
    };
    return { element, init };
};
//# sourceMappingURL=SideBar.js.map