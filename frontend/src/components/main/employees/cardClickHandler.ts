import Router from "../../../Router.js";

export const cardClickHandler = (e: Event) => {
  const card = (e.target as Element)?.closest(".employee") as HTMLElement;
  if (!card) return;
  const id = card.dataset.id;
  if (!id) return;

  Router.navigate(`user/${id}`);
};
