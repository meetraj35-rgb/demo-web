import React from "react";
import { NavLink } from "react-router-dom";
import "../Styles/Sidebar.css";

const navigation = [
  { to: "/", label: "Home", icon: "house", end: true },
  { to: "/dashboard", label: "Dashboard", icon: "grid" },
];

export default function Sidebar({ open, onNavigate }) {
  return (
    <aside
      id="wealthify-sidebar"
      className={`wealthify-sidebar${open ? " wealthify-sidebar-open" : ""}`}
    >
      <nav aria-label="Main navigation" className="nav flex-column gap-1">
        {navigation.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className="wealthify-nav-link"
            onClick={onNavigate}
          >
            <i className={`bi bi-${icon}`} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}