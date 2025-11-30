const grid = document.querySelector(".desktop-content .employee-grid");
const list = document.querySelector(".desktop-content .employees-list");
const listM = document.querySelector(".mobile-content .employees-list");

const template = document.getElementById("nothing-found-template");

const insertedNodes = [];

export const notFound = {
  render: () => {
    [grid, list, listM].forEach((el) => {
      el.style.display = "none";
    });
    [grid, listM].forEach((el) => {
      const clone = template.content.cloneNode(true);
      const node = Array.from(clone.children)[0];

      insertedNodes.push(node);
      el.after(node);
    });
  },
  reset: () => {
    [grid, list, listM].forEach((el) => {
      el.style.display = "";
    });
    while (insertedNodes.length > 0) {
      insertedNodes.pop().remove();
    }
  },
};
