
import React, { useState } from "react";
import "../../Styles/Planning.css";

export default function Emi() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(5);

  const p = Number(amount);
  const r = Number(rate) / 1200;
  const n = Number(years) * 12;
  const valid = p > 0 && r >= 0 && n > 0;

  const emi = valid
    ? r === 0
      ? p / n
      : (p * r) / (1 - Math.pow(1 + r, -n))
    : 0;

  const total = emi * n;

  const money = (value) =>
    value.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    });

  return (
    <div className="planning-page">
      <h2>EMI Calculator</h2>
      <p className="planning-subtitle">
        Plan your loan repayments smarter.
      </p>

      <div className="planning-grid">
        <div className="planning-card">
          <h4>Loan Details</h4>

          <label>Loan Amount (₹)</label>
          <input
            type="number"
            className="form-control"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <label>Annual Interest Rate (%)</label>
          <input
            type="number"
            className="form-control"
            min="0"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />

          <label>Loan Duration (Years)</label>
          <input
            type="number"
            className="form-control"
            min="1"
            value={years}
            onChange={(e) => setYears(e.target.value)}
          />

          {!valid && (
            <p className="text-danger mt-3">
              Enter valid loan details.
            </p>
          )}
        </div>

        <div className="planning-result">
          <i className="bi bi-calculator"></i>
          <p>Monthly EMI</p>
          <h1>{money(emi)}</h1>
          <hr />
          <p>Principal Amount: {money(valid ? p : 0)}</p>
          <p>Total Interest: {money(valid ? total - p : 0)}</p>
          <p>Total Payment: {money(valid ? total : 0)}</p>
        </div>
      </div>
    </div>
  );
}
