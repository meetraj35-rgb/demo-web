
import React from "react";
import { Link } from "react-router-dom";
import "../../Styles/User.css";

const features = [
  {
    icon: "grid-1x2",
    title: "Financial Dashboard",
    text: "Track your income, expenses and financial balance.",
    to: "/dashboard"
  },
  {
    icon: "piggy-bank",
    title: "Smart Savings",
    text: "Build your savings and secure your financial future.",
    to: "/savings"
  },
  {
    icon: "bullseye",
    title: "Financial Goals",
    text: "Set financial targets and achieve your dreams.",
    to: "/goals"
  },
  {
    icon: "graph-up-arrow",
    title: "Investment Tracker",
    text: "Track your investments and monitor their growth.",
    to: "/investments"
  },
  {
    icon: "calculator",
    title: "EMI Calculator",
    text: "Calculate your monthly loan repayments easily.",
    to: "/emi-calculator"
  },
  {
    icon: "cash-stack",
    title: "SIP Calculator",
    text: "Estimate your future investment returns.",
    to: "/sip-calculator"
  },
  {
    icon: "file-earmark-bar-graph",
    title: "Financial Reports",
    text: "Understand your financial performance with reports.",
    to: "/reports"
  }
];

const steps = [
  {
    number: "01",
    title: "Understand Your Money",
    text: "Review your income, expenses and available balance."
  },
  {
    number: "02",
    title: "Set Financial Goals",
    text: "Create savings targets for your future dreams."
  },
  {
    number: "03",
    title: "Track Your Progress",
    text: "Monitor savings, investments and financial reports."
  }
];

export default function Home() {
  return (
    <div className="wealthify-home">

      {/* HERO SECTION */}

      <section className="wf-home-hero">

        <div className="wf-home-hero-copy">

          <span className="wf-home-eyebrow">
            <i className="bi bi-stars"></i>
            SMART PERSONAL FINANCE
          </span>

          <h1>
            Manage Money.
            <br />
            <span>Build Wealth.</span>
            <br />
            Secure Your Future.
          </h1>

          <p>
            Take control of your financial journey with
            Wealthify. Manage your money, build savings,
            track investments and achieve your financial
            goals in one place.
          </p>

          <div className="wf-home-actions">

            <Link
              to="/dashboard"
              className="wf-home-btn wf-home-btn-primary"
            >
              Open Dashboard
              <i className="bi bi-arrow-right"></i>
            </Link>

            <a
              href="#wealthify-features"
              className="wf-home-btn wf-home-btn-outline"
            >
              Explore Features
            </a>

          </div>

          <div className="wf-home-hero-note">
            <i className="bi bi-check-circle"></i>
            Simple Tools. Smart Decisions.
          </div>

        </div>

        {/* FINANCIAL PREVIEW */}

        <div className="wf-home-preview">

          <div className="wf-home-preview-top">
            <span>
              <i className="bi bi-bar-chart-line me-2"></i>
              Wealthify Overview
            </span>

            <span className="wf-home-demo">
              DEMO DATA
            </span>
          </div>

          <div className="wf-home-balance">
            <span>Net Balance</span>
            <strong>₹27,000</strong>
            <small>Monthly Financial Overview</small>
          </div>

          <div className="wf-home-mini-grid">

            <div>
              <i className="bi bi-arrow-down-left wf-home-in"></i>
              <span>Total Income</span>
              <strong>₹45,000</strong>
            </div>

            <div>
              <i className="bi bi-arrow-up-right wf-home-out"></i>
              <span>Total Expenses</span>
              <strong>₹18,000</strong>
            </div>

          </div>

          <div className="wf-home-chart-title">
            <strong>Monthly Money Flow</strong>

            <span>
              <i className="wf-home-dot"></i>
              Income

              <i className="wf-home-dot wf-home-dot-muted"></i>
              Expenses
            </span>
          </div>

          <div className="wf-home-chart">

            {[
              [55, 30],
              [70, 44],
              [62, 39],
              [83, 48],
              [74, 35],
              [95, 38]
            ].map(([income, expense], index) => (

              <div
                className="wf-home-bar-group"
                key={index}
              >

                <div className="wf-home-bar-pair">

                  <span
                    style={{ height: `${income}%` }}
                  ></span>

                  <span
                    style={{ height: `${expense}%` }}
                  ></span>

                </div>

                <small>
                  {
                    ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
                    [index]
                  }
                </small>

              </div>

            ))}

          </div>

          <div className="wf-home-preview-bottom">
            <i className="bi bi-info-circle me-1"></i>
            Illustrative financial data.
          </div>

        </div>

      </section>

      {/* BENEFITS SECTION */}

      <div className="wf-home-benefits">

        <div>
          <i className="bi bi-wallet2"></i>
          <span>All-in-One Finance Management</span>
        </div>

        <div>
          <i className="bi bi-currency-rupee"></i>
          <span>Designed for Indian Rupees</span>
        </div>

        <div>
          <i className="bi bi-phone"></i>
          <span>Fully Responsive Website</span>
        </div>

      </div>

      {/* FEATURES SECTION */}

      <section
        className="wf-home-section"
        id="wealthify-features"
      >

        <div className="wf-home-heading">

          <span>OUR FEATURES</span>

          <h2>Everything You Need to Manage Money</h2>

          <p>
            Powerful financial tools designed to help you
            make smarter money decisions.
          </p>

        </div>

        <div className="wf-home-feature-grid">

          {features.map((feature) => (

            <article
              className="wf-home-feature"
              key={feature.title}
            >

              <div className="wf-home-icon">
                <i className={`bi bi-${feature.icon}`}></i>
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.text}</p>

              <div className="wf-home-feature-links">

                <Link to={feature.to}>
                  Explore Tool
                  <i className="bi bi-arrow-up-right"></i>
                </Link>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="wf-home-section">

        <div className="wf-home-heading">

          <span>HOW IT WORKS</span>

          <h2>Three Steps to Financial Success</h2>

          <p>
            Start your journey towards better financial habits.
          </p>

        </div>

        <div className="wf-home-step-grid">

          {steps.map((step) => (

            <article key={step.number}>

              <span className="wf-home-step-number">
                {step.number}
              </span>

              <h3>{step.title}</h3>

              <p>{step.text}</p>

            </article>

          ))}

        </div>

      </section>

      {/* CALL TO ACTION */}

      <section className="wf-home-cta">

        <div>

          <span>START YOUR JOURNEY</span>

          <h2>Your Future Begins With a Plan.</h2>

          <p>
            Start building better financial habits today.
          </p>

        </div>

        <Link
          to="/goals"
          className="wf-home-btn wf-home-btn-primary"
        >
          Set Your Financial Goal
          <i className="bi bi-arrow-right"></i>
        </Link>

      </section>

    </div>
  );
}
