import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="not-found-container">
      <div className="not-found-card">
        <h1 className="not-found-title">404</h1>
        <p className="not-found-message">Page not found</p>
        <Link href={"/"} className="not-found-btn">
          Go Home
        </Link>
      </div>
    </div>
  );
}
