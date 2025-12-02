export const UserDetails = () => {
  const element = document.createElement("div");
  element.className = "user-details";
  element.innerHTML = `
  <div class="center user-details-center">
    <article class="user">

      <!-- ================= AVATAR & USERNAME ================= -->
      <section class="avatar">
        <img src="./assets/images/avatars/luffy.webp" alt="" class="img avatar-img" />

        <div class="username">
          <h2 class="title">Luffy Monkey</h2>
          <h4 class="subtitle">Monkey D. Luffy</h4>
        </div>

        <button class="btn copy-link">
          <img src="./assets/images/icons/link.svg" alt="" />
          <span class="text">Copy link</span>
        </button>

        <button class="btn edit">
          <img src="./assets/images/icons/edit.svg" alt="" />
          <span class="text">Edit</span>
        </button>
      </section>


      <!-- ================= USER INFO (RIGHT SIDE) ================= -->
      <section class="info">

        <!-- ********** GENERAL INFO ********** -->
        <div class="info-section general-info">
          <h3 class="info-section-title">General info</h3>

          <div class="info-section-container">

            <!-- row pattern repeats -->
            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/department.svg" class="field-icon" />
                <span class="field-name">Department</span>
              </div>
              <div class="value">Web & Mobile</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/building.svg" class="field-icon" />
                <span class="field-name">Building</span>
              </div>
              <div class="value">Street with number (Country)</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/room.svg" class="field-icon" />
                <span class="field-name">Room</span>
              </div>
              <div class="value">1404</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/desk.svg" class="field-icon" />
                <span class="field-name">Desk number</span>
              </div>
              <div class="value">20</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/date.svg" class="field-icon" />
                <span class="field-name">Date of birth</span>
              </div>
              <div class="value">01 Jan 1901</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/manager.svg" class="field-icon" />
                <span class="field-name">Manager</span>
              </div>
              <!-- ADDITIONAL blue-text CLASS REQUESTED -->
              <div class="value blue-text">John Snow</div>
            </div>

          </div>
        </div>


        <!-- ********** CONTACTS ********** -->
        <div class="info-section contacts">
          <h3 class="info-section-title">Contacts</h3>

          <div class="info-section-container">

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/phone.svg" class="field-icon" />
                <span class="field-name">Mobile phone</span>
              </div>
              <!-- ADDITIONAL blue-text CLASS REQUESTED -->
              <div class="value blue-text">+971600555555</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/mail.svg" class="field-icon" />
                <span class="field-name">Email</span>
              </div>
              <div class="value blue-text">monkey.luffy@leverx.com</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/skype.svg" class="field-icon" />
                <span class="field-name">Skype</span>
              </div>
              <div class="value blue-text">live:cid.asdhj23112dnjqd1</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/id.svg" class="field-icon" />
                <span class="field-name">C-Number</span>
              </div>
              <div class="value">C5336116</div>
            </div>

          </div>
        </div>


        <!-- ********** TRAVEL INFO ********** -->
        <div class="info-section travel-info">
          <h3 class="info-section-title">Travel info</h3>

          <div class="info-section-container">

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/earth.svg" class="field-icon" />
                <span class="field-name">Citizenship</span>
              </div>
              <div class="value">Country</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/visa.svg" class="field-icon" />
                <span class="field-name">Visa 1</span>
              </div>
              <div class="value">National visa type D (Country)</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/calendar.svg" class="field-icon" />
                <span class="field-name">Visa 1 validity period (expired)</span>
              </div>
              <div class="value">10 May 2022 – 09 May 2023</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/visa.svg" class="field-icon" />
                <span class="field-name">Visa 2</span>
              </div>
              <div class="value">National visa type C (Country)</div>
            </div>

            <div class="row">
              <div class="field">
                <img src="./assets/images/icons/calendar.svg" class="field-icon" />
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
