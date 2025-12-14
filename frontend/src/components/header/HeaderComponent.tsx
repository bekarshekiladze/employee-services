import { Link, NavLink } from "react-router-dom";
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
            <Link className="user-info" to={`/users/${user?._id}`}>
              <div className="user-info-content">
                <img
                  className="img avatar"
                  src={avatar(user?.user_avatar ?? "luffy.webp")}
                  alt={user?.first_name}
                />
                {/* name */}
                <p className="username">
                  {user?.first_name || "Dummy"} {user?.last_name || "Name"}
                </p>
              </div>
            </Link>
            <button className="logout-btn" onClick={logout}>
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
