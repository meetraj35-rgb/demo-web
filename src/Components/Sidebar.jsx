
import React from "react";
import { NavLink } from "react-router-dom";
import "../Styles/Sidebar.css";

const navigation = [

  {
    title: "USER MANAGEMENT",
    links: [
      {
        to: "/",
        label: "Home",
        icon: "house",
        end: true
      },
      {
        to: "/dashboard",
        label: "Dashboard",
        icon: "grid"
      },
      {
        to: "/login",
        label: "Login",
        icon: "box-arrow-in-right"
      },
      {
        to: "/register",
        label: "Register",
        icon: "person-plus"
      },
      {
        to: "/profile",
        label: "My Profile",
        icon: "person-circle"
      },
      {
        to: "/settings",
        label: "Settings",
        icon: "gear"
      }
    ]
  },

  {
    title: "FINANCIAL PLANNING",
    links: [
      {
        to: "/savings",
        label: "Savings",
        icon: "piggy-bank"
      },
      {
        to: "/goals",
        label: "Financial Goals",
        icon: "bullseye"
      },
      {
        to: "/investments",
        label: "Investments",
        icon: "graph-up-arrow"
      },
      {
        to: "/emi-calculator",
        label: "EMI Calculator",
        icon: "calculator"
      },
      {
        to: "/sip-calculator",
        label: "SIP Calculator",
        icon: "cash-stack"
      },
      {
        to: "/reports",
        label: "Reports",
        icon: "file-earmark-bar-graph"
      }
    ]
  }

];

export default function Sidebar({ open, onNavigate }) {
  return (
    <aside
      id="wealthify-sidebar"
      className={`wealthify-sidebar${
        open ? " wealthify-sidebar-open" : ""
      }`}
    >

      <nav
        aria-label="Main navigation"
        className="nav flex-column gap-1"
      >

        {navigation.map((section) => (

          <React.Fragment key={section.title}>

            <div className="wf-sidebar-heading">
              {section.title}
            </div>

            {section.links.map(({ to, label, icon, end }) => (

              <NavLink
                key={to}
                to={to}
                end={end}
                className="wealthify-nav-link"
                onClick={onNavigate}
              >

                <i
                  className={`bi bi-${icon}`}
                  aria-hidden="true"
                />

                <span>{label}</span>

              </NavLink>

            ))}

          </React.Fragment>

        ))}

      </nav>

    </aside>
  );
}
