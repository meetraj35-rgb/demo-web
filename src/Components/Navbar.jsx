import React from "react";
import { NavLink } from "react-router-dom";
import "../Styles/Navbar.css";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const menus = [
  {
    title: "Finance",
    items: [
      ["Income", "/income"],
      ["Expenses", "/expenses"],
      ["Categories", "/categories"],
      ["Transactions", "/transactions"],
      ["Budget", "/budget"],
      ["Analysis", "/analysis"],
    ],
  },
  {
    title: "Financial Planning",
    items: [
      ["Savings", "/savings"],
      ["Financial Goals", "/goals"],
      ["Investments", "/investments"],
    ],
  },
  {
    title: "Calculators",
    items: [
      ["EMI Calculator", "/emi-calculator"],
      ["SIP Calculator", "/sip-calculator"],
    ],
  },
];
return(
    <nav className="navbar navbar-expand-xl navbar-dark wealth-navbar sticky-top">
      <div className="container-fluid px-4">

        <NavLink className="navbar-brand" to="/">
          <i className="bi bi-bar-chart-line-fill me-2"></i>
          Wealthify
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#wealthNavbar"
          aria-controls="wealthNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="wealthNavbar"
        >
          <ol className="navbar-nav mx-auto mb-2 mb-xl-0">

            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            </li>

            {menus.map((menu) => (
              <li
                className="nav-item dropdown"
                key={menu.title}
              >
                <button
                  className="nav-link dropdown-toggle"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  type="button"
                >
                  {menu.title}
                </button>

                <ol className="dropdown-menu">
                  {menu.items.map(([name, path]) => (
                    <li key={path}>
                      <NavLink
                        className="dropdown-item"
                        to={path}
                      >
                        {name}
                      </NavLink>
                    </li>
                  ))}
                </ol>
              </li>
            ))}

            <li className="nav-item">
              <NavLink className="nav-link" to="/reports">
                Reports
              </NavLink>
            </li>

          </ol>
          <ThemeToggle />
          <ol className="navbar-nav">
            <li className="nav-item dropdown">
              
              <button
                className="nav-link dropdown-toggle account-btn"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                type="button"
              >
                
                <i className="bi bi-person-circle me-2"></i>
                Account
              </button>

              <ol className="dropdown-menu dropdown-menu-end">
                <li>
                  <NavLink className="dropdown-item" to="/login">
                    Login
                  </NavLink>
                </li>

                <li>
                  <NavLink className="dropdown-item" to="/register">
                    Register
                  </NavLink>
                </li>

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <NavLink className="dropdown-item" to="/profile">
                    My Profile
                  </NavLink>
                </li>

                <li>
                  <NavLink className="dropdown-item" to="/settings">
                    Settings
                  </NavLink>
                </li>
              </ol>
            </li>
          </ol>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;