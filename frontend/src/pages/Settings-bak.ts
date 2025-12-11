import { Header } from "../components/header/Header-bak.js";
import { SettingsComponent } from "../components/SettingsComponent/SettingsComponent.js";
import { clearRoot } from "../utils/clearRoot.js";

export const Settings = async () => {
  const root = document.getElementById("root");
  if (!root) {
    throw new Error("Couldnt find the root element");
  }
  const container = document.createElement("div");
  container.className = "container";

  const header = Header();
  const settings = await SettingsComponent();

  container.append(header.element);
  container.append(settings.element);

  clearRoot();
  root.append(container);

  // initializes
  settings.init();
};
