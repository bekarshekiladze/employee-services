import { formatDate } from "../../utils/formatDate.js";
import { getUser } from "../../utils/getUser.js";

export const UserDetails = async (id: string) => {
  const user = await getUser(id);
  if (!user) throw new Error("User not found.");
  const {
    isRemoteWork,
    building,
    room,
    phone,
    citizenship,
    cnumber,
    date_birth,
    department,
    desk_number,
    email,
    first_name,
    last_name,
    first_native_name,
    last_native_name,
    middle_native_name,
    skype,
    user_avatar,
    visa: [{ issuing_country, start_date, end_date, type }],
  } = user;

  const element = document.createElement("main");
  element.className = "main user-details";
  element.innerHTML = `
  <div class="center user-details-center">
    <article class="user">

      <section class="avatar">
        <div class="user-details-avatar-wrapper${
          isRemoteWork ? " remote" : ""
        }">
          <img src=${
            new URL(
              `../../../assets/images/avatars/${user_avatar}`,
              import.meta.url
            ).href
          } alt="${first_name}" class="img avatar-img"/>
        </div>

        <div class="username">
          <h2 class="title">${first_name} ${last_name}</h2>
          <h4 class="subtitle">${first_native_name} ${middle_native_name} ${last_native_name}</h4>
        </div>

        <button class="btn copy-link">
          <img src=${
            new URL("../../../assets/images/icons/copy.svg", import.meta.url)
              .href
          } alt="icon" />
          <span class="text">Copy link</span>
        </button>

        <button class="btn edit">
          <img src=${
            new URL("../../../assets/images/icons/edit.svg", import.meta.url)
              .href
          } alt="icon" />
          <span class="text">Edit</span>
        </button>
      </section>


      <section class="info">

        <div class="info-section general-info">
          <h3 class="info-section-title">General info</h3>

          <div class="info-section-container">

            <!-- row pattern repeats -->
            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/briefcase.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Department</span>
              </div>
              <div class="value">${department}</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/building.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Building</span>
              </div>
              <div class="value">${building}</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/door.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Room</span>
              </div>
              <div class="value">${room}</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/hash.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Desk number</span>
              </div>
              <div class="value">${desk_number}</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/calendar.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Date of birth</span>
              </div>
              <div class="value">${formatDate(date_birth)}</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/user.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Manager</span>
              </div>
              <div class="value blue-text">John Snow</div>
            </div>

          </div>
        </div>


        <div class="info-section contacts">
          <h3 class="info-section-title">Contacts</h3>

          <div class="info-section-container">

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/phone.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Mobile phone</span>
              </div>
              <div class="value blue-text">${phone}</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/email.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Email</span>
              </div>
              <div class="value blue-text">${email}</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/skype.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Skype</span>
              </div>
              <div class="value blue-text">${skype}</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/c-number.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">C-Number</span>
              </div>
              <div class="value">${cnumber}</div>
            </div>

          </div>
        </div>


        <div class="info-section travel-info">
          <h3 class="info-section-title">Travel info</h3>

          <div class="info-section-container">

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/globe.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Citizenship</span>
              </div>
              <div class="value">${citizenship}</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/visa.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Visa 1</span>
              </div>
              <div class="value">${type} (${issuing_country})</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/calendar.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Visa 1 validity period (expired)</span>
              </div>
              <div class="value">${formatDate(start_date)} – ${formatDate(
    end_date
  )}</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/visa.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Visa 2</span>
              </div>
              <div class="value">National visa type C (Country)</div>
            </div>

            <div class="row">
              <div class="field">
                <img src=${
                  new URL(
                    "../../../assets/images/icons/calendar.svg",
                    import.meta.url
                  ).href
                } class="field-icon" />
                <span class="field-name">Visa 2 validity period</span>
              </div>
              <div class="value">10 May 2024 – 09 May 2025</div>
            </div>

          </div>
        </div>

      </section>

    </article>
  </div>`;

  const init = async () => {};

  return { element, init };
};
