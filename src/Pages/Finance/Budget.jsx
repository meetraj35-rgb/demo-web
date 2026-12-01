import React, { useState } from "react";
import { useFinance } from "../../Context/Financecontext";
import { formatCurrency } from "../../Utils/Calculations";
import { STORAGE_KEYS } from "../../Utils/Storage";
import { localDate, useFinanceList } from "./Transactions";

export default function Budget() {
  const { currentUser, transactions, storageError } = useFinance();

  if (storageError) return <p className="alert alert-danger" role="alert">{storageError}</p>;
  if (!currentUser) return <p className="alert alert-info">Select a demo user to manage budgets.</p>;

  return <BudgetEditor key={currentUser.id} userId={currentUser.id} transactions={transactions} />;
}

function blankBudget(month = localDate().slice(0, 7)) {
  return { category: "", month, amount: "" };
}

function BudgetEditor({ userId, transactions }) {
  const { records, loadError, save } = useFinanceList(STORAGE_KEYS.budgets);
  const categories = useFinanceList(STORAGE_KEYS.categories);
  const [form, setForm] = useState(blankBudget);
  const [viewMonth, setViewMonth] = useState(() => localDate().slice(0, 7));
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const expenses = transactions.filter((record) => record.type === "expense");
  const names = [
    ...new Set([
      ...categories.records
        .filter((record) => record?.userId === userId && record.type === "expense")
        .map((record) => record.name),
      ...expenses.map((record) => record.category),
    ].filter(Boolean)),
  ].sort();

  const visibleRecords = records.filter(
    (record) => record?.userId === userId && (!viewMonth || record.month === viewMonth)
  );

  function changeField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function resetForm(month) {
    setForm(blankBudget(month));
    setEditingId(null);
    setError("");
  }

  function saveBudget(event) {
    event.preventDefault();
    setError("");
    const category = form.category.trim();
    const amount = Number(form.amount);

    if (!category || !/^\d{4}-(0[1-9]|1[0-2])$/.test(form.month) ||
      !Number.isFinite(amount) || amount <= 0) {
      setError("Enter a category, valid month and positive budget amount.");
      return;
    }

    try {
      const budget = {
        id: editingId ?? window.crypto.randomUUID(),
        userId,
        category,
        month: form.month,
        amount,
      };

      save((allRecords) => {
        const duplicate = allRecords.some((record) =>
          record?.userId === userId && record.id !== editingId &&
          record.month === budget.month && record.category === category
        );
        if (duplicate) throw new Error("A budget already exists for this category and month.");
        if (editingId === null) return [...allRecords, budget];

        const original = allRecords.find(
          (record) => record?.id === editingId && record.userId === userId
        );
        if (!original) throw new Error("This budget no longer exists.");
        return allRecords.map((record) => record === original ? budget : record);
      });

      setViewMonth(form.month);
      resetForm(form.month);
    } catch (saveError) {
      setError(saveError.message || "Could not save the budget.");
    }
  }

  function deleteBudget(budget) {
    if (!window.confirm(`Delete the ${budget.category} budget for ${budget.month}?`)) return;
    try {
      save((allRecords) => allRecords.filter(
        (record) => !(record?.id === budget.id && record.userId === userId)
      ));
      if (editingId === budget.id) resetForm(budget.month);
      setError("");
    } catch {
      setError("Could not delete the budget.");
    }
  }

  return (
    <section className="wf-finance d-grid gap-3">
      <h1 className="finance-heading h2">Budget Management</h1>
      {(loadError || error) && (
        <p className="alert alert-danger mb-0" role="alert">{loadError || error}</p>
      )}
      {categories.loadError && (
        <p className="alert alert-warning mb-0" role="alert">{categories.loadError}</p>
      )}

      <form className="finance-card card card-body" onSubmit={saveBudget}>
        <div className="row g-3">
          <label className="col-md-4">
            Expense category
            <input className="form-control" name="category" value={form.category}
              list="budget-category-options" onChange={changeField} maxLength={60} required />
            <datalist id="budget-category-options">
              {names.map((name) => <option key={name} value={name} />)}
            </datalist>
          </label>
          <label className="col-md-4">
            Month
            <input className="form-control" type="month" name="month" value={form.month}
              onChange={changeField} required />
          </label>
          <label className="col-md-4">
            Budget amount (₹)
            <input className="form-control" type="number" name="amount" value={form.amount}
              min="0.01" step="0.01" onChange={changeField} required />
          </label>
        </div>
        <div className="d-flex gap-2 mt-3">
          <button type="submit" className="btn btn-primary finance-submit" disabled={!!loadError}>
            {editingId === null ? "Add budget" : "Save changes"}
          </button>
          {editingId !== null && (
            <button type="button" className="btn btn-outline-secondary"
              onClick={() => resetForm(viewMonth || undefined)}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="finance-card card card-body">
        <label className="mb-3">
          Filter by month
          <input className="form-control" type="month" value={viewMonth}
            onChange={(event) => setViewMonth(event.target.value)} />
        </label>
        {visibleRecords.length === 0 ? (
          <p className="finance-empty text-muted mb-0">No budgets found.</p>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">Month</th>
                  <th scope="col">Category</th>
                  <th scope="col">Budget</th>
                  <th scope="col">Spent</th>
                  <th scope="col">Remaining</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleRecords.map((budget) => {
                  const spent = expenses.reduce((total, record) => {
                    const matchesBudget = record.category === budget.category &&
                      record.date.startsWith(`${budget.month}-`);
                    return matchesBudget && Number.isFinite(record.amount) && record.amount > 0
                      ? total + record.amount
                      : total;
                  }, 0);
                  const remaining = Math.round((budget.amount - spent) * 100) / 100;

                  return (
                    <tr key={budget.id}>
                      <td>{budget.month}</td>
                      <td>{budget.category}</td>
                      <td>{formatCurrency(budget.amount)}</td>
                      <td>{formatCurrency(spent)}</td>
                      <td className={remaining < 0 ? "text-danger" : ""}>
                        {formatCurrency(remaining)}
                        {remaining < 0 && <small className="d-block">Over budget</small>}
                      </td>
                      <td>
                        <div className="d-flex flex-wrap gap-2">
                          <button type="button" className="btn btn-sm btn-outline-primary"
                            onClick={() => {
                              setEditingId(budget.id);
                              setError("");
                              setForm({
                                category: budget.category,
                                month: budget.month,
                                amount: String(budget.amount),
                              });
                            }}>
                            Edit
                          </button>
                          <button type="button" className="btn btn-sm btn-outline-danger"
                            onClick={() => deleteBudget(budget)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}