
import React from "react";
import { Link, Route, Routes } from "react-router-dom";

// =================================
// COMMON COMPONENTS
// =================================

import Layout from "./Components/Layout";
import ProtectedRoute from "./Components/ProtectedRoute";
import GoogleAuthRedirect from "./Components/GoogleAuthRedirect";

// =================================
// CSS
// =================================

import "./App.css";

// =================================
// MEMBER 1 - USER MODULE
// =================================

import Home from "./Pages/User/Home";
import Login from "./Pages/User/Login";
import Register from "./Pages/User/Register";
import ForgotPassword from "./Pages/User/ForgotPassword";
import Dashboard from "./Pages/User/Dashboard";
import Profile from "./Pages/User/Profile";
import Setting from "./Pages/User/Setting";

// =================================
// MEMBER 2 - FINANCE MODULE
// =================================

import Income from "./Pages/Finance/Income";
import Expence from "./Pages/Finance/Expence";
import Category from "./Pages/Finance/Category";
import Transactions from "./Pages/Finance/Transactions";
import Budget from "./Pages/Finance/Budget";
import Analysis from "./Pages/Finance/Analysis";

// =================================
// MEMBER 3 - PLANNING MODULE
// =================================

import Savings from "./Pages/Planning/Savings";
import Goals from "./Pages/Planning/Goals";
import Investment from "./Pages/Planning/Investment";
import Emi from "./Pages/Planning/Emi";
import Sip from "./Pages/Planning/Sip";
import Reports from "./Pages/Planning/Reports";

// =================================
// 404 PAGE NOT FOUND
// =================================

function NotFound() {
  return (
    <section className="text-center py-5">

      <h1 className="display-1 fw-bold text-success">
        404
      </h1>

      <h2>Page Not Found</h2>

      <p className="text-muted">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link to="/" className="btn btn-success mt-3">
        <i className="bi bi-house-door me-2"></i>
        Back to Home
      </Link>

    </section>
  );
}

// =================================
// MAIN APP COMPONENT
// =================================

export default function App() {
  return (
    <>

      {/* Google Login Redirect */}
      <GoogleAuthRedirect />

      <Routes>

        {/* ==========================
            AUTHENTICATION PAGES
            Without Navbar and Footer
        ========================== */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* ==========================
            COMMON WEBSITE LAYOUT
        ========================== */}

        <Route element={<Layout />}>

          {/* Public Home Page */}

          <Route
            index
            element={<Home />}
          />

          {/* ==========================
              PROTECTED ROUTES
              Login Required
          ========================== */}

          <Route element={<ProtectedRoute />}>

            {/* MEMBER 1 - USER MODULE */}

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="/settings"
              element={<Setting />}
            />

            {/* MEMBER 2 - FINANCE MODULE */}

            <Route
              path="/income"
              element={<Income />}
            />

            <Route
              path="/expenses"
              element={<Expence />}
            />

            <Route
              path="/categories"
              element={<Category />}
            />

            <Route
              path="/transactions"
              element={<Transactions />}
            />

            <Route
              path="/budget"
              element={<Budget />}
            />

            <Route
              path="/analysis"
              element={<Analysis />}
            />

            {/* MEMBER 3 - PLANNING MODULE */}

            <Route
              path="/savings"
              element={<Savings />}
            />

            <Route
              path="/goals"
              element={<Goals />}
            />

            <Route
              path="/investments"
              element={<Investment />}
            />

            <Route
              path="/emi-calculator"
              element={<Emi />}
            />

            <Route
              path="/sip-calculator"
              element={<Sip />}
            />

            <Route
              path="/reports"
              element={<Reports />}
            />

          </Route>

          {/* 404 PAGE */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Route>

      </Routes>

    </>
  );
}
