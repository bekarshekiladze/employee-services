export const gridTemplate = () => {
    const div = document.createElement("div");
    div.innerHTML = `<article class="employee">
    <!-- avatar -->
    <div class="avatar">
      <div class=avatar-img-wrapper>
        <img
          class="img"
          src="./assets/images/avatars/avat1.webp"
          alt="francesco reed"
        />
      </div>
      <h3 class="name">Francesco Reed</h3>
    </div>
    <!-- info -->
    <div class="employee-info">
      <div class="field">
        <img src="./assets/images/icons/briefcase.svg" alt="briefcase" />
        <span class="department">Web & Mobile</span>
      </div>
      <div class="door">
        <img src="./assets/images/icons/door.svg" alt="door" />
        <span class="room">LPT1403</span>
      </div>
    </div>
  </article>`;
    return div.firstElementChild;
};
//# sourceMappingURL=gridTemplate.js.map