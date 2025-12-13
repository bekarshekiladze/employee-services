import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { avatar, icon } from "../utils/assetLoader";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SidebarComponent({ isOpen, onClose }: SidebarProps) {
  const { logout, user } = useAuth();
  return (
    <aside className={`side-menu ${isOpen ? "open" : ""}`} id="side-menu">
      {/* profile */}
      <NavLink to={`/users/${user?._id}`} className="side-user-profile">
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
      </NavLink>
      {/* navbar */}
      <nav className="side-navbar">
        <a href="" className="side-nav-link active">
          address book
        </a>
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
