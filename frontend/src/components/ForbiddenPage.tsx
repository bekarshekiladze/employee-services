"use client";

import Link from "next/link";

import { image } from "../utils/assetLoader";

export default function ForbiddenPage() {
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
        <Link href="/" className="forbidden-btn">
          Go Home
        </Link>
      </div>
    </div>
  );
}
