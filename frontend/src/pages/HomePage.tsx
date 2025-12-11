import { useState } from "react";
import HeaderComponent from "../components/header/HeaderComponent";
import SidebarComponent from "../components/SidebarComponent";
import BackdropComponent from "../components/BackdropComponent";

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
      <main className="main">{/* Your main content goes here */}</main>
    </>
  );
}
