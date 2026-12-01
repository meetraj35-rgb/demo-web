
import React, { useState, useEffect } from "react";
import "../../Styles/Planning.css";

export default function Investment() {
  const [investments, setInvestments] = useState(() =>
    JSON.parse(
      localStorage.getItem("wealthify_investments") || "[]"
    )
  );

  const [name, setName] = useState("");
  const [type, setType] = useState("Mutual Fund");
  const [amount, setAmount] = useState("");
  const [current, setCurrent] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "wealthify_investments",
      JSON.stringify(investments)
    );
  }, [investments]);

  const addInvestment = (e) => {
    e.preventDefault();

    if (
      !name.trim() ||
      Number(amount) <= 0 ||
      Number(current) < 0
    ) return;

    setInvestments([
      ...investments,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        type,
        amount: Number(amount),
        current: Number(current)
      }
    ]);

    setName("");
    setAmount("");
    setCurrent("");
  };

  const deleteInvestment = (id) => {
    if (window.confirm("Delete this investment?")) {
      setInvestments(
        investments.filter((item) => item.id !== id)
      );
    }
  };

  const updateInvestment = (id) => {
    const value = window.prompt("Enter new current value:");

    if (value === null || value.trim() === "") return;

    const number = Number(value);

    if (!Number.isFinite(number) || number < 0) return;

    setInvestments(
      investments.map((item) =>
        item.id === id ? { ...item, current: number } : item
      )
    );
  };

  const invested = investments.reduce(
    (sum, item) => sum + item.amount, 0
  );

  const currentValue = investments.reduce(
    (sum, item) => sum + item.current, 0
  );

  const profit = currentValue - invested;

  return (
    <div className="planning-page">
      <h2>Investment Tracker</h2>
      <p className="planning-subtitle">
        Monitor your investment portfolio.
      </p>

      <div className="planning-stats">
        <div className="planning-card">
          <p>Total Invested</p>
          <h3>₹{invested.toLocaleString("en-IN")}</h3>
        </div>

        <div className="planning-card">
          <p>Current Value</p>
          <h3>₹{currentValue.toLocaleString("en-IN")}</h3>
        </div>

        <div className="planning-card">
          <p>Profit / Loss</p>
          <h3 className={profit >= 0 ? "text-success" : "text-danger"}>
            ₹{profit.toLocaleString("en-IN")}
          </h3>
        </div>
      </div>

      <div className="planning-card">
        <h4>Add Investment</h4>

        <form onSubmit={addInvestment}>
          <label>Investment Name</label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Investment Type</label>
          <select
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>Mutual Fund</option>
            <option>Stocks</option>
            <option>Gold</option>
            <option>Fixed Deposit</option>
            <option>Other</option>
          </select>

          <label>Invested Amount (₹)</label>
          <input
            type="number"
            className="form-control"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <label>Current Value (₹)</label>
          <input
            type="number"
            className="form-control"
            min="0"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            required
          />

          <button className="planning-btn mt-3">
            Add Investment
          </button>
        </form>
      </div>

      <div className="planning-card mt-4">
        <h4>My Investments</h4>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Invested</th>
                <th>Current</th>
                <th>Profit/Loss</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {investments.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.type}</td>
                  <td>₹{item.amount.toLocaleString("en-IN")}</td>
                  <td>₹{item.current.toLocaleString("en-IN")}</td>
                  <td className={
                    item.current >= item.amount
                      ? "text-success"
                      : "text-danger"
                  }>
                    ₹{(item.current - item.amount).toLocaleString("en-IN")}
                  </td>
                  <td>
                    <button
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={() => updateInvestment(item.id)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>

                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => deleteInvestment(item.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {investments.length === 0 && (
          <p className="planning-empty">No investments added.</p>
        )}
      </div>
    </div>
  );
}
