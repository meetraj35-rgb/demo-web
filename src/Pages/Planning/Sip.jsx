
import React, { useState } from "react";
import "../../Styles/Planning.css";

export default function Sip() {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const p = Number(monthly);
  const r = Number(rate) / 1200;
  const n = Number(years) * 12;
  const valid = p > 0 && r >= 0 && n > 0;

  const invested = valid ? p * n : 0;

  const futureValue = valid
    ? r === 0
      ? invested
      : p * (Math.pow(1 + r, n) - 1) / r * (1 + r)
    : 0;

  const money = (value) =>
    "₹" + Math.round(value).toLocaleString("en-IN");

  return (
    <div className="planning-page">
      <h2>SIP Calculator</h2>
      <p className="planning-subtitle">
        Small investments. Bigger financial goals.
      </p>

      <div className="planning-grid">
        <div className="planning-card">
          <h4>Investment Details</h4>

          <label>Monthly Investment (₹)</label>
          <input
            type="number"
            className="form-control"
            min="1"
            value={monthly}
            onChange={(e) => setMonthly(e.target.value)}
          />

          <label>Expected Annual Return (%)</label>
          <input
            type="number"
            className="form-control"
            min="0"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />

          <label>Investment Period (Years)</label>
          <input
            type="number"
            className="form-control"
            min="1"
            value={years}
            onChange={(e) => setYears(e.target.value)}
          />

          {!valid && (
            <p className="text-danger mt-3">
              Enter valid investment details.
            </p>
          )}
        </div>

        <div className="planning-result">
          <i className="bi bi-graph-up-arrow"></i>
          <p>Estimated Total Value</p>
          <h1>{money(futureValue)}</h1>
          <hr />
          <p>Invested Amount: {money(invested)}</p>
          <p>Estimated Returns: {money(futureValue - invested)}</p>
          <small>
            Assumes beginning-of-month contributions.
            Actual returns are not guaranteed.
          </small>
        </div>
      </div>
    </div>
  );
}
