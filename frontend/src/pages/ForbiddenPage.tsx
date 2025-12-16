import { useNavigate } from "react-router-dom";
import { image } from "../utils/assetLoader";

export default function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <div className="forbidden-container">
      <div className="forbidden-card">
        <img
          src={image("shallnot.webp")}
          alt="You shall not pass"
          className="forbidden-image"
        />
        <h1 className="forbidden-title">403</h1>
        <p className="forbidden-message">Access Forbidden</p>
        <p className="forbidden-description">
          You don't have permission to access this resource.
        </p>
        <button className="forbidden-btn" onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    </div>
  );
}
