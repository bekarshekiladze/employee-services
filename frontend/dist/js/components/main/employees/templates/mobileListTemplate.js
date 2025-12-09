export const mobileListTemplate = () => {
    const div = document.createElement("div");
    div.innerHTML = `<article class="employee">
    <div class="avatar">
      <div class="employee-img-wrapper">
        <img
          class="img"
          src=""
          alt="Francesco Reed"
        />
      </div>
      <h3 class="username">Francesco Reed</h3>
    </div>
    <div class="department">
      <img src="" />
      <span class="department-name">Web & Mobile</span>
    </div>
  </article>`;
    return div.firstElementChild;
};
//# sourceMappingURL=mobileListTemplate.js.map