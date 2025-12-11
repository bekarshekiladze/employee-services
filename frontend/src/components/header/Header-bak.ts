import { getStoredUser, logOut } from "../../auth/auth.js";
import { avatar, icon } from "../../utils/assetLoader.js";
import { addListener } from "../../utils/eventListenerCleaner.js";

export const Header = () => {
  const element = document.createElement("header");
  const currentUser = getStoredUser();
  element.className = "header";

  let avatarUrl = "";
  // if (currentUser?.user_avatar) {
  //   avatarUrl = new URL(
  //     `../../../assets/images/avatars/${currentUser.user_avatar}`,
  //     import.meta.url
  //   ).href;
  // }

  element.innerHTML = `
  <div class="center header-center">
      <!-- Heading -->
      <a class="heading" href="/">
        <small class="heading-subtitle">leverx</small>
        <h2 class="heading-title">employee services</h2>
      </a>
      <!-- Navbar -->
      <nav class="navbar">
        <a href="/" class="nav-link address-book-link active">address book</a>
        <a href="/settings" class="nav-link settings-link">Settings</a>
      </nav>
      <!-- Info -->
      <div class="header-info">
        <!-- support info -->
        <button type="button" class="support">
          <img src=${icon("info.svg")} alt="info" />
          <span class="support-text">support</span>
        </button>
        <!-- user profile -->
        <div class="user-profile">
          <a class="user-info" href="/user/${currentUser?._id}">
            <div class="user-info-content">
              <!-- avatar -->
              <img
                class="img avatar"
                src=${avatar(currentUser?.user_avatar ?? "")}
                alt="${currentUser?.first_name}"
              />
              <!-- name -->
              <p class="username">${currentUser?.first_name} ${
    currentUser?.last_name
  }</p>
            </div>
          </a>
          <button class="logout-btn">
            <img src=${
              new URL("../../../assets/images/icons/power.svg", import.meta.url)
                .href
            } />
          </button>
        </div>
      </div>
      <!-- Burger button-->
      <div class="burger-menu">
        <button  class="burger-btn">
          <span></span>
        </button>
      </div>
    </div>`;
  const init = () => {
    element.querySelector(".logout-btn")?.addEventListener("click", logOut);
    const navbar = element.querySelector(".navbar");
    navbar?.addEventListener("click", (e) => {
      const navLink = (e.target as HTMLElement)?.closest(".nav-link");
      console.log(navLink);
    });
  };

  return { element, init };
};
