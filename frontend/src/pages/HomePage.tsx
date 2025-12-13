import { useState } from "react";
import HeaderComponent from "../components/Header/HeaderComponent";
import SidebarComponent from "../components/SidebarComponent";
import BackdropComponent from "../components/BackdropComponent";
import MainContentComponent from "../components/MainContent/MainContentComponent";

export default function HomePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <>
      <HeaderComponent
        onBurgerClick={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />
      <SidebarComponent isOpen={isSidebarOpen} onClose={closeSidebar} />
      <BackdropComponent isVisible={isSidebarOpen} onClick={closeSidebar} />
      <MainContentComponent />
    </>
  );
}
