import React from "react";

export default function Statcard({ label, value, icon, tone = "default" }) {
  return (
    <article className="wealthify-stat-card h-100">
      <i
        className={`bi bi-${icon} wealthify-stat-icon wealthify-stat-${tone}`}
        aria-hidden="true"
      />
      <div>
        <h2 className="wealthify-stat-label">{label}</h2>
        <p className="wealthify-stat-value">{value}</p>
      </div>
    </article>
  );
}