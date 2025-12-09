export const notFoundTemplate = () => {
    const div = document.createElement("div");
    div.innerHTML = `<div class="nothing-found">
    <img
      src="./assets/images/not-found.webp"
      alt="not found"
      class="nothing-found-image img"
    />
    <h4 class="nothing-found-title">Nothing found</h4>
    <p class="nothing-found-text">
      No result match your search. Consider trying different search request
    </p>
  </div>`;
    return div.firstElementChild;
};
//# sourceMappingURL=notFoundTemplate.js.map