
import React from "react";
import { Link } from "react-router-dom";

import logo from "../Assets/wealthify-auth-logo.svg";
import artwork from "../Assets/wealthify-login-art.png";

import "../Styles/Auth.css";

export default function AuthShell({
  title,
  subtitle,
  children
}) {
  return (
    <main className="wf-auth">

      {/* LEFT SIDE */}

      <section className="wf-auth-intro">

        <Link
          to="/"
          className="wf-auth-brand wf-auth-brand-light"
        >
          <img src={logo} alt="" />
          <span>
            Wealth<span>ify</span>
          </span>
        </Link>

        <p className="wf-auth-tagline">
          Manage Money. Build Wealth. Secure Your Future.
        </p>

        <h1>
          Smart Finance
          <br />
          for a <span>Better Tomorrow</span>
        </h1>

        <p className="wf-auth-description">
          Track your expenses, plan your goals,
          and grow your wealth with Wealthify.
        </p>

        <ul className="wf-auth-benefits">

          <li>
            <i className="bi bi-graph-up-arrow" />
            Track Expenses
          </li>

          <li>
            <i className="bi bi-bullseye" />
            Plan Goals
          </li>

          <li>
            <i className="bi bi-shield-check" />
            Invest Smartly
          </li>

        </ul>

        <img
          className="wf-auth-art"
          src={artwork}
          alt="Financial Growth"
        />

      </section>

      {/* RIGHT SIDE */}

      <section className="wf-auth-card">

        <Link
          to="/"
          className="wf-auth-brand wf-auth-brand-card"
        >
          <img src={logo} alt="" />

          <span>
            Wealth<span>ify</span>
          </span>
        </Link>

        <h2>{title}</h2>

        <p className="wf-auth-subtitle">
          {subtitle}
        </p>

        {children}

        <Link className="wf-auth-back" to="/">
          <i className="bi bi-arrow-left" />
          {" "}Back to Home
        </Link>

        <p className="wf-auth-demo">
          Educational finance project.
          Do not enter sensitive financial data.
        </p>

      </section>

    </main>
  );
}
