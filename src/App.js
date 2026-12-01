
import React from "react";
import { Link, Route, Routes } from "react-router-dom";

import Layout from "./Components/Layout";
import "./App.css";

// =============================
// USER MODULE
// =============================

import Home from "./Pages/User/Home";
import Dashboard from "./Pages/User/Dashboard";
import Login from "./Pages/User/Login";
import Register from "./Pages/User/Register";
import Profile from "./Pages/User/Profile";
import Setting from "./Pages/User/Setting";

// =============================
// PLANNING MODULE
// =============================

import Emi from "./Pages/Planning/Emi";
import Sip from "./Pages/Planning/Sip";
import Savings from "./Pages/Planning/Savings";
import Goals from "./Pages/Planning/Goals";
import Investment from "./Pages/Planning/Investment";
import Reports from "./Pages/Planning/Reports";

// =============================
// PAGE NOT FOUND
// =============================

function NotFound() {
  return (
    <section className="text-center py-5">
      <h1>404</h1>
      <h2>Page Not Found</h2>

      <Link to="/" className="btn btn-success mt-3">
        Back to Home
      </Link>
    </section>
  );
}

// =============================
// MAIN APP ROUTES
// =============================

export default function App() {
  return (
    <Routes>

      <Route element={<Layout />}>

        {/* USER MODULE */}

        <Route index element={<Home />} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/settings"
          element={<Setting />}
        />

        {/* PLANNING MODULE */}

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

        {/* PAGE NOT FOUND */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Route>

    </Routes>
  );
}
