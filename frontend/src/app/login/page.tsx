"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoginComponent from "@/components/LoginComponent";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace("/");
    }
  }, [user, router]);

  return <LoginComponent />;
}
