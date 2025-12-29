import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="not-found-container">
      <div className="not-found-card">
        <h1 className="not-found-title">404</h1>
        <p className="not-found-message">Page not found</p>
        <button className="not-found-btn" onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    </div>
  );
}
