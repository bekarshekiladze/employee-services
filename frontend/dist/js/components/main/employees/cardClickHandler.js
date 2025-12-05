import Router from "../../../Router.js";
export const cardClickHandler = (e) => {
    const card = e.target?.closest(".employee");
    if (!card)
        return;
    const id = card.dataset.id;
    if (!id)
        return;
    Router.navigate(`user/${id}`);
};
//# sourceMappingURL=cardClickHandler.js.map