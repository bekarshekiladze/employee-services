import { logOut } from "../../auth/auth.js";
export const Header = () => {
    const element = document.createElement("header");
    element.className = "header";
    element.innerHTML = `
  <div class="center header-center">
      <!-- Heading -->
      <a class="heading" href="/">
        <small class="heading-subtitle">leverx</small>
        <h2 class="heading-title">employee services</h2>
      </a>
      <!-- Navbar -->
      <nav class="navbar">
        <a href="/" class="nav-link active">address book</a>
      </nav>
      <!-- Info -->
      <div class="header-info">
        <!-- support info -->
        <button type="button" class="support">
          <img src="/assets/images/icons/info.svg" alt="info" />
          <span>support</span>
        </button>
        <!-- user profile -->
        <div class="user-profile">
          <a class="user-info" href="/user/d6d206e5-2ca4-443d-8404-dc05284e2d15">
            <div class="user-info-content">
              <!-- avatar -->
              <img
                class="img avatar"
                src="/assets/images/avatars/luffy.webp"
                alt="Steve Cook"
              />
              <!-- name -->
              <p class="username">Luffy Monkey</p>
            </div>
          </a>
          <button class="logout-btn">
            <img src="/assets/images/icons/power.svg" alt="logout button" />
          </button>
        </div>
      </div>
      <!-- Burger button-->
      <div class="burger-menu">
        <button for="sidebar-toggle" class="burger-btn">
          <span></span>
        </button>
      </div>
    </div>`;
    const init = () => {
        element.querySelector(".logout-btn")?.addEventListener("click", logOut);
    };
    return { element, init };
};
//# sourceMappingURL=Header.js.map