
import React from "react";
import { NavLink } from "react-router-dom";
import "../Styles/Sidebar.css";

const navigation = [
  { to: "/", label: "Home", icon: "house", end: true },
  { to: "/dashboard", label: "Dashboard", icon: "grid" },

  // Financial Planning Modules

  { to: "/savings", label: "Savings", icon: "piggy-bank" },
  { to: "/goals", label: "Financial Goals", icon: "bullseye" },
  { to: "/investments", label: "Investments", icon: "graph-up-arrow" },
  { to: "/emi-calculator", label: "EMI Calculator", icon: "calculator" },
  { to: "/sip-calculator", label: "SIP Calculator", icon: "cash-stack" },
  { to: "/reports", label: "Reports", icon: "file-earmark-bar-graph" },
];

export default function Sidebar({ open, onNavigate }) {
  return (
    <aside
      id="wealthify-sidebar"
      className={`wealthify-sidebar${open ? " wealthify-sidebar-open" : ""}`}
    >
      <nav
        aria-label="Main navigation"
        className="nav flex-column gap-1"
      >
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
