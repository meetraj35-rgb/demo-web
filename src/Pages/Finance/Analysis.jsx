import React, { useState } from "react";
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useFinance } from "../../Context/Financecontext";
import { formatCurrency } from "../../Utils/Calculations";
import { localDate } from "./Transactions";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

const chartOptions = {
  responsive: true,
  indexAxis: "y",
  scales: {
    x: {
      beginAtZero: true,
      ticks: {
        callback: (value) => formatCurrency(Number(value)),
      },
    },
  },
  plugins: {
    tooltip: {
      callbacks: {
        label: (item) => formatCurrency(item.parsed.x),
      },
    },
  },
};

export default function Analysis() {
  const { currentUser, transactions, storageError } = useFinance();
  const [month, setMonth] = useState(() => localDate().slice(0, 7));

  if (storageError) return <p className="alert alert-danger" role="alert">{storageError}</p>;
  if (!currentUser) return <p className="alert alert-info">Select a demo user to view expense analysis.</p>;

  const totals = new Map();

  for (const record of transactions) {
    const matchesMonth = !month || record.date.startsWith(`${month}-`);
    if (record.type !== "expense" || !matchesMonth ||
      !Number.isFinite(record.amount) || record.amount <= 0) {
      continue;
    }

    const category = record.category || "Uncategorized";
    totals.set(category, (totals.get(category) || 0) + record.amount);
  }

  const rows = [...totals.entries()].sort((first, second) => second[1] - first[1]);
  const total = rows.reduce((sum, [, amount]) => sum + amount, 0);
  const data = {
    labels: rows.map(([category]) => category),
    datasets: [{
      label: "Expenses",
      data: rows.map(([, amount]) => amount),
      backgroundColor: "#10B981",
      borderRadius: 4,
    }],
  };

  return (
    <section className="wf-finance d-grid gap-3">
      <h1 className="finance-heading h2">Expense Analysis</h1>
      <div className="finance-card card card-body">
        <label className="align-self-start mb-3">
          Filter by month
          <input className="form-control" type="month" value={month}
            onChange={(event) => setMonth(event.target.value)} />
        </label>
        <p className="mb-0">Total expenses <strong>{formatCurrency(total)}</strong></p>
      </div>

      <div className="finance-card card card-body">
        <h2 className="h5">Spending by category</h2>
        {rows.length === 0 ? (
          <p className="finance-empty text-muted mb-0">No expenses found for this period.</p>
        ) : (
          <>
            <Bar data={data} options={chartOptions} aria-label="Expenses by category" role="img" />
            <div className="table-responsive mt-3">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col">Amount</th>
                    <th scope="col">Share of expenses</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([category, amount]) => (
                    <tr key={category}>
                      <td>{category}</td>
                      <td>{formatCurrency(amount)}</td>
                      <td>{((amount / total) * 100).toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}