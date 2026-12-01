
import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Footer.css";

export default function Footer() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="wealthify-footer">

      <div className="wf-footer-grid">

        {/* ABOUT WEBSITE */}

        <div className="wf-footer-about">

          <Link to="/" className="wf-footer-brand">

            <i className="bi bi-bar-chart-line"></i>

            Wealthify

          </Link>

          <p>
            Manage Money. Build Wealth.
            Secure Your Future.
          </p>

          <p className="wf-footer-description">
            Wealthify is a smart personal finance
            management platform designed to help users
            track their finances, build savings and
            achieve financial goals.
          </p>

        </div>

        {/* QUICK LINKS */}

        <div className="wf-footer-links">

          <h2>Quick Links</h2>

          <Link to="/">Home</Link>

          <Link to="/dashboard">Dashboard</Link>

          <Link to="/reports">Financial Reports</Link>

        </div>

        {/* FINANCIAL PLANNING */}

        <div className="wf-footer-links">

          <h2>Financial Planning</h2>

          <Link to="/savings">Savings</Link>

          <Link to="/goals">Financial Goals</Link>

          <Link to="/investments">Investments</Link>

        </div>

        {/* CALCULATORS */}

        <div className="wf-footer-links">

          <h2>Financial Tools</h2>

          <Link to="/emi-calculator">
            EMI Calculator
          </Link>

          <Link to="/sip-calculator">
            SIP Calculator
          </Link>

        </div>

      </div>

      {/* DISCLAIMER */}

      <div className="wf-footer-note">

        <i className="bi bi-info-circle"></i>

        <span>
          Wealthify is a BCA internship project created
          for educational purposes. Financial projections
          are estimates and not guaranteed returns.
        </span>

      </div>

      {/* COPYRIGHT */}

      <div className="wf-footer-bottom">

        <span>
          © {new Date().getFullYear()} Wealthify.
          All Rights Reserved.
        </span>

        <span>

          <i className="bi bi-code-slash me-2"></i>

          Developed by Binary Brothers  ( Harsh Mistry , Meetraj Parmar , Nishar Shaikh )

        </span>

        <button
          type="button"
          className="wf-footer-top"
          onClick={scrollToTop}
        >
          Back to Top
          <i className="bi bi-arrow-up ms-2"></i>
        </button>

      </div>

    </footer>
  );
}
