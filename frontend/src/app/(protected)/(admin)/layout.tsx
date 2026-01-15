"use client";

import { useAuth } from "@/contexts/AuthContext";
import { redirect } from "next/navigation";
import { useEffect } from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      redirect("/login");
    }
    if (!user || user.role !== "Admin") {
      redirect("/403");
    }
  }, [user, isAuthenticated]);

  if (!user || user.role !== "Admin") {
    return null;
  }

  return <>{children}</>;
}
