import { Employee } from "../../../types/employee";

export const singleSettingTemplate = (employee: Employee) => {
  const {
    _id,
    user_avatar,
    first_name,
    first_native_name,
    last_name,
    last_native_name,
  } = employee;
  const element = document.createElement("tbody");
  element.innerHTML = `<tr class="row user-row">
            <td>
              <div class="user">
                <div class="avatar-wrapper">
                  <img src="${
                    new URL(
                      `../../../assets/images/avatars/${user_avatar}`,
                      import.meta.url
                    ).href
                  }" class="img avatar" alt="asdf"/>
                </div>
                <a href="user/${_id}" class="name-wrapper">
                  <h5>${first_name} ${last_name}/</h5>
                  <h5>${first_native_name} ${last_native_name}</h5>
                </a>
              </div>
            </td>
            <td>
              <div class="roles-container address-book-role">
                <button class="role-btn btn active">employee</button>
                <button class="role-btn btn ">hr</button>
              </div>
            </td>
            <td>
              <div class="roles-container vacation-role">
                <button class="role-btn btn active">employee</button>
                <button class="role-btn btn ">PO</button>
                <button class="role-btn btn ">DD</button>
              </div>
            </td>
            <td>
              <div class="roles-container admin-role">
                <button class="role-btn btn active">admin</button>
              </div>
            </td>
          </tr>`;
  return element.firstElementChild;
};
