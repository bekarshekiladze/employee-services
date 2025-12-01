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
