import { switchForm } from "./switchers/switchForm.js";
import { switchView } from "./switchers/switchView.js";
import { getData } from "../../utils/getData.js";
import { renderEmployees } from "./employees/renderEmployees.js";
import { initiateBasicForm } from "./simpleSearch.js";
import { cardClickHandler } from "./employees/cardClickHandler.js";
import { addListener } from "../../utils/eventListenerCleaner.js";
import { icon } from "../../utils/assetLoader.js";

export const Main = () => {
  const element = document.createElement("main");
  element.className = "main";
  element.innerHTML = `
          <!-- Desktop View Content -->
          <div class="desktop-content">
            <div class="center main-center-desktop">
              <!-- Search section -->
              <aside class="search-section">
                <!-- tabs -->
                <div class="tabs-panel search-tabs">
                  <button class="search-tab basic-search-tab active">
                    <p class="search-tab-name">basic search</p>
                  </button>
                  <button class="search-tab advanced-search-tab">
                    <p class="search-tab-name">advanced search</p>
                  </button>
                </div>
                <!-- basic form -->
                <form action="404.html" class="simple-search active">
                  <div class="form-group">
                    <input
                      type="search"
                      class="simple-search-input"
                      placeholder="john Smith"
                      name="search"
                    />
                  </div>
                  <div class="form-group">
                    <button class="simple-search-submit">search</button>
                  </div>
                </form>




                
                <!-- advanced form -->
                <form action="404.html" class="advanced-search">
                  <!-- input group -->
                  <div class="input-group">
                    <p class="group-name">Name</p>
                    <input name=name type="text" placeholder="john Smith" />
                  </div>

                  <!-- input group -->
                  <div class="input-group">
                    <p class="group-name">Email</p>
                    <input name=email type="email" placeholder="john.smith@leverx.com" />
                  </div>

                  <div class="form-group">
                    <!-- input group -->
                    <div class="input-group">
                      <p class="group-name">Phone</p>
                      <input name="phone" type="phone" placeholder="Phone number" />
                    </div>
                    <!-- input group -->
                    <div class="input-group">
                      <p class="group-name">Skype</p>
                      <input name="skype" type="text" placeholder="SkypeID" />
                    </div>
                  </div>

                  <div class="form-group">
                    <!-- input group -->
                    <div class="input-group">
                      <p class="group-name">Building</p>
                      <select name="building" id="">
                        <option value="any">Any</option>
                      </select>
                    </div>
                    <!-- input group -->
                    <div class="input-group">
                      <p class="group-name">Room</p>
                      <input name="room" type="text" placeholder="303.1" />
                    </div>
                  </div>

                  <!-- input group -->
                  <div class="input-group">
                    <p class="group-name">Department</p>
                    <select name="department" id="">
                      <option value="any">Any</option>
                    </select>
                  </div>
                  <button class="advanced-search-submit">search</button>
                </form>





                
              </aside>
              <!-- Employees section -->
              <section class="employees-section">
                <!-- tabs -->
                <div class="tabs-panel employees-tabs">
                  <div class="panel-unit">
                    <p class="employees-count">
                      <span class="count">0</span> employees displayed
                    </p>
                  </div>
                  <div class="panel-unit">
                    <div class="view-type">
                      <button class="view-toggle grid-toggle active">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          height="24px"
                          viewBox="0 -960 960 960"
                          width="24px"
                          fill="#232323"
                          class="grid-view-icon"
                        >
                          <path
                            d="M340-540H200q-33 0-56.5-23.5T120-620v-140q0-33 23.5-56.5T200-840h140q33 0 56.5 23.5T420-760v140q0 33-23.5 56.5T340-540Zm-140-80h140v-140H200v140Zm140 500H200q-33 0-56.5-23.5T120-200v-140q0-33 23.5-56.5T200-420h140q33 0 56.5 23.5T420-340v140q0 33-23.5 56.5T340-120Zm-140-80h140v-140H200v140Zm560-340H620q-33 0-56.5-23.5T540-620v-140q0-33 23.5-56.5T620-840h140q33 0 56.5 23.5T840-760v140q0 33-23.5 56.5T760-540Zm-140-80h140v-140H620v140Zm140 500H620q-33 0-56.5-23.5T540-200v-140q0-33 23.5-56.5T620-420h140q33 0 56.5 23.5T840-340v140q0 33-23.5 56.5T760-120Zm-140-80h140v-140H620v140ZM340-620Zm0 280Zm280-280Zm0 280Z"
                          />
                        </svg>
                      </button>
                      <button class="view-toggle list-toggle">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          height="24px"
                          viewBox="0 -960 960 960"
                          width="24px"
                          fill="#232323"
                          class="list-view-icon"
                        >
                          <path
                            d="M280-600v-80h560v80H280Zm0 160v-80h560v80H280Zm0 160v-80h560v80H280ZM160-600q-17 0-28.5-11.5T120-640q0-17 11.5-28.5T160-680q17 0 28.5 11.5T200-640q0 17-11.5 28.5T160-600Zm0 160q-17 0-28.5-11.5T120-480q0-17 11.5-28.5T160-520q17 0 28.5 11.5T200-480q0 17-11.5 28.5T160-440Zm0 160q-17 0-28.5-11.5T120-320q0-17 11.5-28.5T160-360q17 0 28.5 11.5T200-320q0 17-11.5 28.5T160-280Z"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
                <!-- Employee Grid -->
                <div class="employee-grid active"></div>

                <!-- Employee List -->
                <div class="employees-list">
                  <table class="employees-table">
                    <thead>
                      <tr>
                        <th>
                          <div class="table-header photo">
                            <img
                              src=${icon("circle.svg")}
                              alt="circle"
                            />
                            <span class="th-text">Photo</span>
                          </div>
                        </th>
                        <th>
                          <div class="table-header name">
                            <img
                              src=${icon("user.svg")}
                              alt="circle"
                            />
                            <span class="th-text">Name</span>
                          </div>
                        </th>
                        <th>
                          <div class="table-header department">
                            <img
                              src=${icon("briefcase.svg")}
                              alt="circle"
                            />
                            <span class="th-text">Department</span>
                          </div>
                        </th>
                        <th>
                          <div class="table-header room">
                            <img
                              src=${icon("door.svg")}
                              alt="circle"
                            />
                            <span class="th-text">Room</span>
                          </div>
                        </th>
                      </tr>
                      <tr class="spacer">
                        <th></th>
                      </tr>
                    </thead>
                    <tbody class="employees-list-desktop"></tbody>
                  </table>
                </div>
              </section>
            </div>
          </div>

          <!-- Mobile View Content -->
          <div class="mobile-content">
            <!-- search toggle -->
            <section class="search-panel-toggle">
              <div class="center search-panel-center">
                <img
                  src=${
                    new URL(
                      "../../../assets/images/icons/search.svg",
                      import.meta.url
                    ).href
                  }
                  alt="magnifier"
                /><span>open search panel</span>
              </div>
            </section>
            <!-- employees list mobile -->
            <section class="employees-mobile">
              <div class="center">
                <p class="employees-count">
                  <span class="count">0</span> employees displayed
                </p>
                <div class="employees-list"></div>
              </div>
            </section>
          </div>
          <!-- end of Mobile View Content -->
        `;

  const init = async () => {
    const employees = await getData("http://localhost:3000/users");

    renderEmployees(employees);
    initiateBasicForm(employees);
    switchForm();
    switchView();
    addListener(element, "click", cardClickHandler);
  };
  return { element, init };
};
