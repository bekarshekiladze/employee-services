import { getStoredUser, logOut } from "../auth/auth.js";
import Router from "../Router.js";
import { Employee } from "../types/employee.js";
import { icon } from "../utils/assetLoader.js";
import { addListener } from "../utils/eventListenerCleaner.js";
import { backdrop } from "./backdrop-bak.js";

export const SideBar = () => {
  const currentUser: Employee | null = getStoredUser();
  const {
    first_name: firstname,
    last_name: lastname,
    user_avatar: avatar,
    _id,
  } = currentUser || {};
  const element = document.createElement("aside");
  element.className = "side-menu";
  element.id = "side-menu";
  element.innerHTML = `
          <!-- profile -->
          <a href="/user/${_id}" class="side-user-profile">
            <button class="avatar" >
              <img
                src=${
                  new URL(
                    `../../assets/images/avatars/${avatar}`,
                    import.meta.url
                  ).href
                }
                alt="Steve Cook"
                class="img"
              />
            </button>
            <h4 class="username">${firstname} ${lastname}</h4>
            <button class="logout-btn">Sign out</button>
          </a>
          <!-- navbar -->
          <nav class="side-navbar">
            <a href="" class="side-nav-link active">address book</a>
          </nav>
          <!-- help -->
          <div class="side-menu-support">
            <button class="support-button" type="button">
              <img
                class="support-img"
                src=${icon("info.svg")}
                alt="info"
              />
              <span class="support-text">support</span>
            </button>
          </div>
        `;

  const init = () => {
    const logoutBtn = element.querySelector(".logout-btn") as HTMLElement;

    const burgerBtnContainer = document.querySelector(
      ".burger-menu"
    ) as HTMLElement;

    const avatar = document.querySelector(".side-user-profile") as HTMLElement;

    const burgerBtn = document.querySelector(".burger-btn") as HTMLElement;
    const sideBar = document.querySelector(".side-menu") as HTMLElement;
    const backDrop = document.querySelector(".backdrop") as HTMLElement;

    let menuOpen = false;

    const toggleMenu = (bool?: boolean) => {
      menuOpen = bool !== undefined ? bool : !menuOpen;

      const els = [burgerBtn, sideBar, backDrop];
      for (const e of els) {
        if (!e) continue;

        e.classList.toggle("open", menuOpen);
      }
    };
    addListener(logoutBtn, "click", () => {
      logOut();
      Router.resolve();
      toggleMenu(false);
    });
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
        const mainElement = document.querySelector(".main") as HTMLElement;
        if (sideBar.classList.contains("open")) {
          if (mainElement) mainElement.style.overflow = "hidden";
        } else {
          mainElement.style.overflow = "";
        }
      });

    if (avatar)
      addListener(avatar, "click", (e) => {
        if ((e.target as Element)?.closest(".logout-btn")) return;

        toggleMenu(false);
      });

    const mq = window.matchMedia("(min-width: 48rem)");
    addListener(mq, "change", (e) => {
      if ((e as MediaQueryListEvent).matches) {
        toggleMenu(false);
      }
    });
  };

  return { element, init };
};
