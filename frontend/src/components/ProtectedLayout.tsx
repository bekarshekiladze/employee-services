import { useState } from "react";
import HeaderComponent from "./Header/HeaderComponent";
import SidebarComponent from "./SidebarComponent";
import BackdropComponent from "./BackdropComponent";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" />;
  }

  return (
    <>
      <HeaderComponent
        onBurgerClick={() => {
          setIsSidebarOpen(!isSidebarOpen);
        }}
        isSidebarOpen={isSidebarOpen}
      />
      <SidebarComponent
        isOpen={isSidebarOpen}
        onClose={() => {
          setIsSidebarOpen(false);
        }}
      />
      <BackdropComponent
        isVisible={isSidebarOpen}
        onClick={() => {
          setIsSidebarOpen(false);
        }}
      />
      <Outlet />
    </>
  );
}
