"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Employee } from "../types/employee";
// import { useNavigate } from "react-router-dom";

import * as authService from "../auth/auth";

interface AuthContextType {
  user: Employee | null;
  isAuthenticated: boolean;
  login: (
    credentials: { username: string; password: string },
    rememberMe: boolean
  ) => Promise<string | null>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Employee | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // const navigate = useNavigate();

  useEffect(() => {
    const storedUser = authService.getStoredUser();
    setUser(storedUser);
    setIsLoading(false);
  }, []);

  const login = async (
    credentials: { username: string; password: string },
    rememberMe = false
  ) => {
    const result = await authService.logIn(credentials, rememberMe);
    if (result) {
      const newUser = authService.getStoredUser();
      setUser(newUser);
      // navigate("/");
    }
    return result;
  };

  const logout = () => {
    authService.logOut();
    setUser(null);
    // navigate("/sign-in");
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, logout, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
