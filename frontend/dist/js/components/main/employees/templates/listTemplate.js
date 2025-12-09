export const listTemplate = () => {
    const tbody = document.createElement("tbody");
    tbody.innerHTML = `<tr class="employee">
    <td class="employee-img">
      <div>
        <img
          class="img"
          src=""
          alt="Andrew Savage"
        />
      </div>
    </td>
    <td class="employee-name">
      <p>Francesco Reed</p>
    </td>
    <td class="employee-department">
      <p>Web & Mobile</p>
    </td>
    <td class="employee-room">
      <p>LPT1403</p>
    </td>
  </tr>`;
    return tbody.firstElementChild;
};
//# sourceMappingURL=listTemplate.js.map