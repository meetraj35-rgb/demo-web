
import React, { useState } from "react";
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import "../../Styles/Planning.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Reports() {
  const [month, setMonth] = useState("");

  const transactions = JSON.parse(
    localStorage.getItem("wealthify_transactions") || "[]"
  );

  const savings = JSON.parse(
    localStorage.getItem("wealthify_savings") || "[]"
  );

  const investments = JSON.parse(
    localStorage.getItem("wealthify_investments") || "[]"
  );

  const filtered = transactions.filter(
    (item) => !month || String(item.date).startsWith(month)
  );

  const income = filtered
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expense = filtered
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalSavings = savings.reduce(
    (sum, item) => sum + Number(item.amount), 0
  );

  const totalInvestment = investments.reduce(
    (sum, item) => sum + Number(item.amount), 0
  );

  const chartData = {
    labels: ["Income", "Expenses"],
    datasets: [
      {
        label: "Amount (₹)",
        data: [income, expense],
        backgroundColor: ["#10B981", "#EF4444"],
        borderRadius: 8,
        maxBarThickness: 100
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { beginAtZero: true }
    }
  };

  return (
    <div className="planning-page">
      <div className="planning-card-heading">
        <div>
          <h2>Financial Reports</h2>
          <p className="planning-subtitle">
            Understand your financial performance.
          </p>
        </div>

        <button
          className="planning-btn"
          onClick={() => window.print()}
        >
          <i className="bi bi-printer me-2"></i>
          Print Report
        </button>
      </div>

      <div className="planning-card mb-4">
        <label>Select Report Month</label>

        <input
          type="month"
          className="form-control"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />

        <button
          className="btn btn-outline-primary mt-3"
          onClick={() => setMonth("")}
        >
          All Time
        </button>
      </div>

      <div className="planning-stats">
        <div className="planning-card">
          <p>Total Income</p>
          <h3 className="text-success">
            ₹{income.toLocaleString("en-IN")}
          </h3>
        </div>

        <div className="planning-card">
          <p>Total Expenses</p>
          <h3 className="text-danger">
            ₹{expense.toLocaleString("en-IN")}
          </h3>
        </div>

        <div className="planning-card">
          <p>Net Income</p>
          <h3>₹{(income - expense).toLocaleString("en-IN")}</h3>
        </div>

        <div className="planning-card">
          <p>All-Time Savings</p>
          <h3>₹{totalSavings.toLocaleString("en-IN")}</h3>
        </div>

        <div className="planning-card">
          <p>All-Time Investments</p>
          <h3>₹{totalInvestment.toLocaleString("en-IN")}</h3>
        </div>
      </div>

      <div className="planning-card">
        <h4>Income vs Expenses</h4>

        <div className="planning-chart">
          <Bar data={chartData} options={options} />
        </div>
      </div>

      <div className="planning-card mt-4">
        <h4>Transaction Report</h4>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.type}</td>
                  <td>{item.category}</td>
                  <td>₹{Number(item.amount).toLocaleString("en-IN")}</td>
                  <td>{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <p className="planning-empty">
            No transactions available.
          </p>
        )}
      </div>
    </div>
  );
}
