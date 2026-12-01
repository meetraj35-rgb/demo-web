import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Navbar.css";

export default function Navbar({ sidebarOpen, onToggleSidebar }) {
  return (
    <header className="wealthify-navbar">
      <div className="container-fluid d-flex align-items-center gap-3 px-3 px-lg-4">
        <button
          type="button"
          className="btn btn-outline-light d-lg-none"
          aria-label={sidebarOpen ? "Close navigation" : "Open navigation"}
          aria-controls="wealthify-sidebar"
          aria-expanded={sidebarOpen}
          onClick={onToggleSidebar}
        >
          <i className="bi bi-list" aria-hidden="true" />
        </button>

        <Link to="/" className="wealthify-brand">
          <i className="bi bi-bar-chart-line" aria-hidden="true" />
          Wealthify
        </Link>
      </div>
    </header>
  );
}