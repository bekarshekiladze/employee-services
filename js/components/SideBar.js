export const SideBar = () => {
  const element = document.createElement("aside");
  element.className = "side-menu";
  element.id = "side-menu";
  element.innerHTML = `
          <!-- profile -->
          <div class="side-user-profile">
            <div class="avatar">
              <img
                src="./assets/images/avatars/avat6.webp"
                alt="Steve Cook"
                class="img"
              />
            </div>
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
                src="./assets/images/icons/info.svg"
                alt="info"
              />
              <span class="support-text">support</span>
            </button>
          </div>
        `;

  const init = () => {
    const burgerBtnContainer = document.querySelector(".burger-menu");

    const burgerBtn = document.querySelector(".burger-btn");
    const sideBar = document.querySelector(".side-menu");
    const backDrop = document.querySelector(".backdrop");

    burgerBtnContainer.addEventListener("click", (e) => {
      burgerBtn.classList.toggle("open");
      sideBar.classList.toggle("open");
      backDrop.classList.toggle("open");
    });

    backDrop.addEventListener("click", (e) => {
      e.target.classList.toggle("open");
      sideBar.classList.toggle("open");
      burgerBtn.classList.toggle("open");
    });

    sideBar.addEventListener("transitionend", () => {
      const mainElement = document.querySelector(".main");
      if (sideBar.classList.contains("open")) {
        mainElement.style.overflow = "hidden";
      } else {
        mainElement.style.overflow = "";
      }
    });
  };

  return { element, init };
};
