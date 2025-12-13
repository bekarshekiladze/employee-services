import { NavLink } from "react-router-dom";
import { getStoredUser, logOut } from "../../auth/auth";
import { avatar, icon } from "../../utils/assetLoader";
import { useAuth } from "../../contexts/AuthContext";

interface HeaderProps {
  onBurgerClick: () => void;
  isSidebarOpen: boolean;
}

export default function HeaderComponent({
  onBurgerClick,
  isSidebarOpen,
}: HeaderProps) {
  const currentUser = getStoredUser();
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="center header-center">
        {/* Heading */}
        <a className="heading" href="/">
          <small className="heading-subtitle">leverx</small>
          <h2 className="heading-title">employee services</h2>
        </a>
        {/* Navbar */}
        <nav className="navbar">
          <NavLink to="/" className="nav-link address-book-link">
            address book
          </NavLink>
          <NavLink to="/settings" className="nav-link settings-link">
            Settings
          </NavLink>
        </nav>
        {/* Info */}
        <div className="header-info">
          {/* support info */}
          <button type="button" className="support">
            <img src={icon("info.svg")} alt="info" />
            <span className="support-text">support</span>
          </button>
          {/* user profile */}
          <div className="user-profile">
            <a className="user-info" href={`/user/${currentUser?._id}`}>
              <div className="user-info-content">
                <img
                  className="img avatar"
                  src={avatar(currentUser?.user_avatar ?? "luffy.webp")}
                  alt={currentUser?.first_name}
                />
                {/* name */}
                <p className="username">
                  {currentUser?.first_name || "Dummy"}{" "}
                  {currentUser?.last_name || "Name"}
                </p>
              </div>
            </a>
            <button className="logout-btn" onClick={logOut}>
              <img src={icon("power.svg")} />
            </button>
          </div>
        </div>
        {/* Burger button*/}
        <div className="burger-menu" onClick={onBurgerClick}>
          <button className={`burger-btn ${isSidebarOpen ? "open" : ""}`}>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
