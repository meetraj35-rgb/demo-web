
import React from "react";
import { Link, Route, Routes } from "react-router-dom";

import Layout from "./Components/Layout";
import Statcard from "./Components/Statcard";

import { useFinance } from "./Context/Financecontext";

import {
  formatCurrency,
  summarizeTransactions
} from "./Utils/Calculations";

import "./App.css";

// USER MODULE

import Home from "./Pages/User/Home";

// PLANNING MODULE

import Emi from "./Pages/Planning/Emi";
import Sip from "./Pages/Planning/Sip";
import Savings from "./Pages/Planning/Savings";
import Goals from "./Pages/Planning/Goals";
import Investment from "./Pages/Planning/Investment";
import Reports from "./Pages/Planning/Reports";


// DASHBOARD

function Dashboard() {

  const {
    currentUser,
    transactions,
    storageError
  } = useFinance();

  const {
    income,
    expenses,
    balance
  } = summarizeTransactions(transactions);

  return (
    <section aria-labelledby="dashboard-title">

      <h1 id="dashboard-title" className="h2 mb-2">
        Financial Dashboard
      </h1>

      {storageError && (
        <p className="alert alert-warning" role="alert">
          {storageError}
        </p>
      )}

      {!storageError && !currentUser && (
        <p className="wealthify-muted mb-4">
          No active demo user. Login to view your
          financial records.
        </p>
      )}

      {!storageError &&
        currentUser &&
        transactions.length === 0 && (

          <p className="wealthify-muted mb-4">
            No transactions found for this user.
          </p>

        )}

      <div className="row g-3">

        <div className="col-12 col-md-6 col-xl-4">

          <Statcard
            label="Total Income"
            value={formatCurrency(income)}
            icon="arrow-down-left"
            tone="income"
          />

        </div>

        <div className="col-12 col-md-6 col-xl-4">

          <Statcard
            label="Total Expenses"
            value={formatCurrency(expenses)}
            icon="arrow-up-right"
            tone="expense"
          />

        </div>

        <div className="col-12 col-md-6 col-xl-4">

          <Statcard
            label="Net Balance"
            value={formatCurrency(balance)}
            icon="wallet2"
            tone="balance"
          />

        </div>

      </div>

    </section>
  );
}


// PAGE NOT FOUND

function NotFound() {
  return (
    <section>

      <h1 className="h2">
        Page Not Found
      </h1>

      <Link to="/">
        Back to Home
      </Link>

    </section>
  );
}


// MAIN ROUTING

export default function App() {

  return (

    <Routes>

      <Route element={<Layout />}>

        {/* USER ROUTES */}

        <Route index element={<Home />} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />


        {/* PLANNING ROUTES */}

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


        {/* NOT FOUND ROUTE */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Route>

    </Routes>

  );
}
