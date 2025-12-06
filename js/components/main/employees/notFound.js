import { notFoundTemplate } from "./templates/notFoundTemplate.js";

export const notFoundCreator = () => {
  let grid, list, listM;
  const init = () => {
    grid = document.querySelector(".desktop-content .employee-grid");
    list = document.querySelector(".desktop-content .employees-list");
    listM = document.querySelector(".mobile-content .employees-list");
  };

  const insertedNodes = [];

  return {
    render: () => {
      init();
      [grid, list, listM].forEach((el) => {
        el.style.display = "none";
      });
      [grid, listM].forEach((el) => {
        const clone = notFoundTemplate();
        console.log(clone);
        const node = Array.from(clone.children)[0];

        insertedNodes.push(clone);
        el.after(clone);

        // insertedNodes.push(node);
        // el.after(node);
      });
    },
    reset: () => {
      init();
      [grid, list, listM].forEach((el) => {
        el.style.display = "";
      });
      while (insertedNodes.length > 0) {
        insertedNodes.pop().remove();
      }
    },
  };
};
