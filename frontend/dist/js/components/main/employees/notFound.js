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
                if (el)
                    el.style.display = "none";
            });
            [grid, listM].forEach((el) => {
                if (!el)
                    return;
                const clone = notFoundTemplate();
                if (!clone)
                    return;
                insertedNodes.push(clone);
                el.after(clone);
                // insertedNodes.push(node);
                // el.after(node);
            });
        },
        reset: () => {
            init();
            [grid, list, listM].forEach((el) => {
                if (el)
                    el.style.display = "";
            });
            while (insertedNodes.length > 0) {
                const node = insertedNodes.pop();
                if (node)
                    node.remove();
            }
        },
    };
};
//# sourceMappingURL=notFound.js.map