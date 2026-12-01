
import React, { useState, useEffect } from "react";
import "../../Styles/Planning.css";

export default function Savings() {
  const [savings, setSavings] = useState(() =>
    JSON.parse(localStorage.getItem("wealthify_savings") || "[]")
  );

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "wealthify_savings",
      JSON.stringify(savings)
    );
  }, [savings]);

  const addSaving = (e) => {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0) return;

    setSavings([
      ...savings,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        amount: Number(amount),
        date: new Date().toLocaleDateString("en-CA")
      }
    ]);

    setTitle("");
    setAmount("");
  };

  const deleteSaving = (id) => {
    if (window.confirm("Delete this saving?")) {
      setSavings(savings.filter((item) => item.id !== id));
    }
  };

  const total = savings.reduce(
    (sum, item) => sum + Number(item.amount), 0
  );

  return (
    <div className="planning-page">
      <h2>Savings Management</h2>
      <p className="planning-subtitle">
        Track your savings and build a secure future.
      </p>

      <div className="planning-summary">
        <i className="bi bi-piggy-bank"></i>
        <p>Total Savings</p>
        <h1>₹{total.toLocaleString("en-IN")}</h1>
      </div>

      <div className="planning-card">
        <h4>Add New Saving</h4>

        <form onSubmit={addSaving}>
          <label>Saving Title</label>
          <input
            className="form-control"
            placeholder="Emergency Fund"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Amount (₹)</label>
          <input
            type="number"
            className="form-control"
            placeholder="Enter amount"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <button className="planning-btn mt-3">
            <i className="bi bi-plus-circle me-2"></i>
            Add Saving
          </button>
        </form>
      </div>

      <div className="planning-card mt-4">
        <h4>Savings History</h4>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {savings.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td className="planning-positive">
                    ₹{Number(item.amount).toLocaleString("en-IN")}
                  </td>
                  <td>{item.date}</td>
                  <td>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => deleteSaving(item.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {savings.length === 0 && (
          <p className="planning-empty">No savings added yet.</p>
        )}
      </div>
    </div>
  );
}
