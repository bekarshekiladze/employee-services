import { getStoredUser, logOut } from "../../auth/auth.js";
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
          <img src=${
            new URL("../../../assets/images/icons/info.svg", import.meta.url)
              .href
          } alt="info" />
          <span class="support-text">support</span>
        </button>
        <!-- user profile -->
        <div class="user-profile">
          <a class="user-info" href="/user/${currentUser?._id}">
            <div class="user-info-content">
              <!-- avatar -->
              <img
                class="img avatar"
                src=${
                  new URL(
                    `../../../assets/images/avatars/${currentUser?.user_avatar}`,
                    import.meta.url
                  ).href
                }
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
  };

  return { element, init };
};
