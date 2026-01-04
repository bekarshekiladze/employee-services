"use client";

import { useState } from "react";
import HeaderComponent from "@/components/Header/HeaderComponent";
import SidebarComponent from "@/components/SidebarComponent";
import BackdropComponent from "@/components/BackdropComponent";
import { useAuth } from "@/contexts/AuthContext";
import { redirect } from "next/navigation";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    redirect("/login");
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
      {children}
    </>
  );
}
