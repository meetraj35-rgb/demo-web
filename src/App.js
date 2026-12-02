
import React from "react";
import { Link, Route, Routes } from "react-router-dom";

import Layout from "./Components/Layout";
import ProtectedRoute from "./Components/ProtectedRoute";

import "./App.css";


// USER MODULE

import Home from "./Pages/User/Home";
import Dashboard from "./Pages/User/Dashboard";
import Login from "./Pages/User/Login";
import Register from "./Pages/User/Register";
import Profile from "./Pages/User/Profile";
import Setting from "./Pages/User/Setting";
import ForgotPassword from "./Pages/User/ForgotPassword";

// FINANCE MODULE

import Income from "./Pages/Finance/Income";
import Expence from "./Pages/Finance/Expence";
import Category from "./Pages/Finance/Category";
import Transactions from "./Pages/Finance/Transactions";
import Budget from "./Pages/Finance/Budget";
import Analysis from "./Pages/Finance/Analysis";

// PLANNING MODULE

import Emi from "./Pages/Planning/Emi";
import Sip from "./Pages/Planning/Sip";
import Savings from "./Pages/Planning/Savings";
import Goals from "./Pages/Planning/Goals";
import Investment from "./Pages/Planning/Investment";
import Reports from "./Pages/Planning/Reports";

// PAGE NOT FOUND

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

// MAIN ROUTES

export default function App() {

  return (

    <Routes>

      {/* FULL SCREEN AUTHENTICATION */}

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

      {/* WEBSITE LAYOUT */}

      <Route element={<Layout />}>

        <Route index element={<Home />} />

        {/* PROTECTED ROUTES */}

        <Route element={<ProtectedRoute />}>

          {/* USER MODULE */}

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

          {/* FINANCE MODULE */}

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

        </Route>

        <Route
          path="*"
          element={<NotFound />}
        />

      </Route>

    </Routes>

  );
}
