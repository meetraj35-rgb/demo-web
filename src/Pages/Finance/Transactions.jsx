import React, { useState } from "react";
import { useFinance } from "../../Context/Financecontext";
import { formatCurrency } from "../../Utils/Calculations";
import { readStorage, writeStorage, STORAGE_KEYS } from "../../Utils/Storage";

export function readFinanceList(key) {
  const records = readStorage(key, []);

  if (!Array.isArray(records)) {
    throw new Error("Saved finance data must be a list.");
  }

  return records;
}

export function updateFinanceList(key, update) {
  const records = readFinanceList(key);
  const updatedRecords = update(records);
  writeStorage(key, updatedRecords);
  return updatedRecords;
}

export function useFinanceList(key) {
  const [state, setState] = useState(() => {
    try {
      return { records: readFinanceList(key), loadError: "" };
    } catch {
      return { records: [], loadError: "Could not read saved finance data." };
    }
  });

  function save(update) {
    const records = updateFinanceList(key, update);
    setState({ records, loadError: "" });
  }

  return { ...state, save };
}

export function localDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function TransactionTable({ records, onEdit, onDelete }) {
  if (records.length === 0) {
    return <p className="finance-empty text-muted mb-0">No transactions found.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="table align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Title</th>
            <th scope="col">Type</th>
            <th scope="col">Category</th>
            <th scope="col">Amount</th>
            <th scope="col">Description</th>
            {onEdit && <th scope="col">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td>{record.date}</td>
              <td>{record.title}</td>
              <td className="text-capitalize">{record.type}</td>
              <td>{record.category}</td>
              <td className="finance-amount">{formatCurrency(record.amount)}</td>
              <td>{record.description || "—"}</td>
              {onEdit && (
                <td>
                  <div className="d-flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => onEdit(record)}
                      aria-label={`Edit ${record.title}`}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(record)}
                      aria-label={`Delete ${record.title}`}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function blankTransaction() {
  return {
    title: "",
    amount: "",
    category: "",
    date: localDate(),
    description: "",
  };
}

export function TransactionManager({ type }) {
  const { currentUser, transactions, storageError, refreshFinance } = useFinance();

  if (storageError) {
    return <p className="alert alert-danger" role="alert">{storageError}</p>;
  }

  if (!currentUser) {
    return <p className="alert alert-info">Select a demo user to manage transactions.</p>;
  }

  return (
    <TransactionEditor
      key={`${currentUser.id}-${type}`}
      userId={currentUser.id}
      type={type}
      records={transactions.filter((record) => record.type === type)}
      refreshFinance={refreshFinance}
    />
  );
}

function TransactionEditor({ userId, type, records, refreshFinance }) {
  const [form, setForm] = useState(blankTransaction);
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const categories = useFinanceList(STORAGE_KEYS.categories);
  const label = type === "income" ? "Income" : "Expense";
  const categoryNames = [
    ...new Set([
      ...categories.records
        .filter((record) => record?.userId === userId && record.type === type)
        .map((record) => record.name),
      ...records.map((record) => record.category),
    ].filter(Boolean)),
  ].sort();

  const visibleRecords = records
    .filter((record) =>
      `${record.title} ${record.category} ${record.description || ""}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    )
    .sort((first, second) => second.date.localeCompare(first.date));

  function resetForm() {
    setForm(blankTransaction());
    setEditingId(null);
    setError("");
  }

  function changeField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function saveTransaction(event) {
    event.preventDefault();
    setError("");

    const amount = Number(form.amount);
    const title = form.title.trim();
    const category = form.category.trim();

    if (!title || !category || !Number.isFinite(amount) || amount <= 0 || !form.date) {
      setError("Enter a title, category, valid amount and date.");
      return;
    }

    try {
      const transaction = {
        id: editingId ?? window.crypto.randomUUID(),
        userId,
        type,
        title,
        amount,
        category,
        date: form.date,
        description: form.description.trim(),
      };

      updateFinanceList(STORAGE_KEYS.transactions, (allRecords) => {
        if (editingId === null) return [...allRecords, transaction];

        const exists = allRecords.some(
          (record) => record?.id === editingId && record.userId === userId
        );
        if (!exists) throw new Error("Transaction disappeared before saving.");

        return allRecords.map((record) =>
          record?.id === editingId && record.userId === userId ? transaction : record
        );
      });

      resetForm();
      refreshFinance();
    } catch {
      setError("Could not save the transaction. Refresh and try again.");
    }
  }

  function editTransaction(record) {
    setError("");
    setEditingId(record.id);
    setForm({
      title: record.title,
      amount: String(record.amount),
      category: record.category,
      date: record.date,
      description: record.description || "",
    });
  }

  function deleteTransaction(record) {
    if (!window.confirm(`Delete "${record.title}"?`)) return;

    try {
      updateFinanceList(STORAGE_KEYS.transactions, (allRecords) =>
        allRecords.filter((item) => !(item?.id === record.id && item.userId === userId))
      );
      if (editingId === record.id) resetForm();
      setError("");
      refreshFinance();
    } catch {
      setError("Could not delete the transaction.");
    }
  }

  return (
    <section className="wf-finance d-grid gap-3">
      <h1 className="finance-heading h2">{label} Management</h1>
      {error && <p className="alert alert-danger mb-0" role="alert">{error}</p>}
      {categories.loadError && (
        <p className="alert alert-warning mb-0" role="alert">{categories.loadError}</p>
      )}

      <form className="finance-card card card-body" onSubmit={saveTransaction}>
        <h2 className="h5">{editingId === null ? `Add ${label}` : `Edit ${label}`}</h2>
        <div className="row g-3">
          <label className="col-md-6">
            Title
            <input className="form-control" name="title" value={form.title}
              onChange={changeField} maxLength={100} required />
          </label>
          <label className="col-md-6">
            Amount (₹)
            <input className="form-control" name="amount" type="number" min="0.01"
              step="0.01" value={form.amount} onChange={changeField} required />
          </label>
          <label className="col-md-6">
            Category
            <input className="form-control" name="category" value={form.category}
              onChange={changeField} list={`${type}-category-options`}
              maxLength={60} required />
            <datalist id={`${type}-category-options`}>
              {categoryNames.map((name) => <option key={name} value={name} />)}
            </datalist>
          </label>
          <label className="col-md-6">
            Date
            <input className="form-control" name="date" type="date"
              value={form.date} onChange={changeField} required />
          </label>
          <label className="col-12">
            Description
            <textarea className="form-control" name="description" rows={2}
              value={form.description} onChange={changeField} maxLength={300} />
          </label>
        </div>
        <div className="d-flex gap-2 mt-3">
          <button className="btn btn-primary finance-submit" type="submit">
            {editingId === null ? "Add transaction" : "Save changes"}
          </button>
          {editingId !== null && (
            <button className="btn btn-outline-secondary" type="button" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="finance-card card card-body">
        <label className="mb-3">
          Search {type}
          <input className="form-control" type="search" value={query}
            onChange={(event) => setQuery(event.target.value)} />
        </label>
        <TransactionTable records={visibleRecords} onEdit={editTransaction}
          onDelete={deleteTransaction} />
      </div>
    </section>
  );
}

export default function Transactions() {
  const { currentUser, transactions, storageError } = useFinance();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [month, setMonth] = useState("");

  if (storageError) return <p className="alert alert-danger" role="alert">{storageError}</p>;
  if (!currentUser) return <p className="alert alert-info">Select a demo user to view transactions.</p>;

  const visibleRecords = transactions
    .filter((record) => {
      const text = `${record.title} ${record.category} ${record.description || ""}`.toLowerCase();
      return text.includes(query.trim().toLowerCase()) &&
        (!type || record.type === type) &&
        (!month || record.date.startsWith(`${month}-`));
    })
    .sort((first, second) => second.date.localeCompare(first.date));

  return (
    <section className="wf-finance d-grid gap-3">
      <h1 className="finance-heading h2">Transaction History</h1>
      <div className="finance-card card card-body">
        <div className="finance-toolbar row g-3 mb-3">
          <label className="col-md-6">
            Search transactions
            <input className="form-control" type="search" value={query}
              onChange={(event) => setQuery(event.target.value)} />
          </label>
          <label className="col-md-3">
            Type
            <select className="form-select" value={type}
              onChange={(event) => setType(event.target.value)}>
              <option value="">All types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
          <label className="col-md-3">
            Month
            <input className="form-control" type="month" value={month}
              onChange={(event) => setMonth(event.target.value)} />
          </label>
        </div>
        <TransactionTable records={visibleRecords} />
      </div>
    </section>
  );
}