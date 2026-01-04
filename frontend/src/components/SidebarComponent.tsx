"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "../contexts/AuthContext";
import { avatar, icon } from "../utils/assetLoader";
import { NAV_ITEMS } from "./header/navConfig";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SidebarComponent({ isOpen, onClose }: SidebarProps) {
  const { logout, user } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    // Cleanup function to restore scrolling when component unmounts
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <aside className={`side-menu ${isOpen ? "open" : ""}`} id="side-menu">
      {/* profile */}
      <Link
        href={`/users/${user?._id}`}
        className="side-user-profile"
        onClick={onClose}
      >
        <button className="avatar">
          <img
            src={avatar(user?.user_avatar ?? "luffy.webp")}
            alt="Steve Cook"
            className="img"
          />
        </button>
        <h4 className="username">
          {user?.first_name} {user?.last_name}
        </h4>
        <button className="logout-btn" onClick={logout}>
          Sign out
        </button>
      </Link>
      {/* navbar */}
      <nav className="side-navbar">
        {NAV_ITEMS.filter(
          (item) => user?.role && item.roles.includes(user?.role)
        ).map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.path} 
              href={item.path} 
              className={`side-nav-link ${isActive ? "active" : ""}`}
              onClick={onClose}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      {/* help */}
      <div className="side-menu-support">
        <button className="support-button" type="button">
          <img className="support-img" src={icon("info.svg")} alt="info" />
          <span className="support-text">support</span>
        </button>
      </div>
    </aside>
  );
}
