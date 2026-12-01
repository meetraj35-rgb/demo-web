import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Layout from "./Components/Layout";
import Statcard from "./Components/Statcard";
import { useFinance } from "./Context/Financecontext";
import { formatCurrency, summarizeTransactions } from "./Utils/Calculations";
import "./App.css";
import Emi from "./Pages/Planning/Emi";
import Sip from "./Pages/Planning/Sip";
import Savings from "./Pages/Planning/Savings";
import Goals from "./Pages/Planning/Goals";
import Investment from "./Pages/Planning/Investment";
import Reports from "./Pages/Planning/Reports";

function Home() {
  return (
    <section className="wealthify-hero">
      <p className="wealthify-hero-label">
        Smart Personal Finance Management System
      </p>
      <h1>Manage Money. Build Wealth. Secure Your Future.</h1>
      <p>
        View your income, expenses, and balance in one place with Wealthify.
      </p>
      <Link to="/dashboard" className="btn wealthify-button">
        Open dashboard
      </Link>
    </section>
  );
}

function Dashboard() {
  const { currentUser, transactions, storageError } = useFinance();
  const { income, expenses, balance } = summarizeTransactions(transactions);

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
          No active demo user. The dashboard can show saved records once the
          User module sets an active user.
        </p>
      )}

      {!storageError && currentUser && transactions.length === 0 && (
        <p className="wealthify-muted mb-4">
          No transactions found for this user.
        </p>
      )}

      <div className="row g-3">
        <div className="col-12 col-md-6 col-xl-4">
          <Statcard
            label="Total income"
            value={formatCurrency(income)}
            icon="arrow-down-left"
            tone="income"
          />
        </div>
        <div className="col-12 col-md-6 col-xl-4">
          <Statcard
            label="Total expenses"
            value={formatCurrency(expenses)}
            icon="arrow-up-right"
            tone="expense"
          />
        </div>
        <div className="col-12 col-md-6 col-xl-4">
          <Statcard
            label="Net balance"
            value={formatCurrency(balance)}
            icon="wallet2"
          />
        </div>
      </div>
    </section>
  );
}

function NotFound() {
  return (
    <section>
      <h1 className="h2">Page not found</h1>
      <Link to="/">Back to home</Link>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/emi-calculator" element={<Emi />} />
<Route path="/sip-calculator" element={<Sip />} />
<Route path="/savings" element={<Savings />} />
<Route path="/goals" element={<Goals />} />
<Route path="/investments" element={<Investment />} />
<Route path="/reports" element={<Reports />} />
      </Route>
    </Routes>
  );
}