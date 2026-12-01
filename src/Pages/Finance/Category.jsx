import React, { useState } from "react";
import { useFinance } from "../../Context/Financecontext";
import { STORAGE_KEYS } from "../../Utils/Storage";
import { readFinanceList, useFinanceList } from "./Transactions";

export default function Category() {
  const { currentUser, storageError } = useFinance();

  if (storageError) return <p className="alert alert-danger" role="alert">{storageError}</p>;
  if (!currentUser) return <p className="alert alert-info">Select a demo user to manage categories.</p>;

  return <CategoryEditor key={currentUser.id} userId={currentUser.id} />;
}

function CategoryEditor({ userId }) {
  const { records, loadError, save } = useFinanceList(STORAGE_KEYS.categories);
  const [name, setName] = useState("");
  const [type, setType] = useState("expense");
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const visibleRecords = records.filter((record) =>
    record?.userId === userId &&
    `${record.name} ${record.type}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  function isInUse(category) {
    const transactions = readFinanceList(STORAGE_KEYS.transactions);
    if (transactions.some((record) =>
      record?.userId === userId && record.type === category.type &&
      record.category === category.name
    )) {
      return true;
    }

    if (category.type === "income") return false;
    return readFinanceList(STORAGE_KEYS.budgets).some((record) =>
      record?.userId === userId && record.category === category.name
    );
  }

  function resetForm() {
    setName("");
    setType("expense");
    setEditingId(null);
    setError("");
  }

  function saveCategory(event) {
    event.preventDefault();
    setError("");
    const cleanName = name.trim();

    if (!cleanName) {
      setError("Enter a category name.");
      return;
    }

    try {
      const category = {
        id: editingId ?? window.crypto.randomUUID(),
        userId,
        name: cleanName,
        type,
      };

      save((allRecords) => {
        const duplicate = allRecords.some((record) =>
          record?.userId === userId && record.id !== editingId && record.type === type &&
          record.name?.toLowerCase() === cleanName.toLowerCase()
        );
        if (duplicate) throw new Error("A category with this name and type already exists.");

        if (editingId === null) return [...allRecords, category];

        const original = allRecords.find(
          (record) => record?.id === editingId && record.userId === userId
        );
        if (!original) throw new Error("This category no longer exists.");

        if ((original.name !== cleanName || original.type !== type) && isInUse(original)) {
          throw new Error("Update the records using this category before editing it.");
        }

        return allRecords.map((record) => record === original ? category : record);
      });

      resetForm();
    } catch (saveError) {
      setError(saveError.message || "Could not save the category.");
    }
  }

  function deleteCategory(category) {
    if (!window.confirm(`Delete "${category.name}"?`)) return;
    try {
      save((allRecords) => {
        if (isInUse(category)) {
          throw new Error("Update the records using this category before deleting it.");
        }
        return allRecords.filter(
          (record) => !(record?.id === category.id && record.userId === userId)
        );
      });
      if (editingId === category.id) resetForm();
      setError("");
    } catch (deleteError) {
      setError(deleteError.message || "Could not delete the category.");
    }
  }

  return (
    <section className="wf-finance d-grid gap-3">
      <h1 className="finance-heading h2">Category Management</h1>
      {(loadError || error) && (
        <p className="alert alert-danger mb-0" role="alert">{loadError || error}</p>
      )}

      <form className="finance-card card card-body" onSubmit={saveCategory}>
        <div className="row g-3">
          <label className="col-md-8">
            Category name
            <input className="form-control" value={name} maxLength={60} required
              onChange={(event) => setName(event.target.value)} />
          </label>
          <label className="col-md-4">
            Type
            <select className="form-select" value={type}
              onChange={(event) => setType(event.target.value)}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>
        </div>
        <div className="d-flex gap-2 mt-3">
          <button type="submit" className="btn btn-primary finance-submit" disabled={!!loadError}>
            {editingId === null ? "Add category" : "Save changes"}
          </button>
          {editingId !== null && (
            <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="finance-card card card-body">
        <label className="mb-3">
          Search categories
          <input className="form-control" type="search" value={query}
            onChange={(event) => setQuery(event.target.value)} />
        </label>
        {visibleRecords.length === 0 ? (
          <p className="finance-empty text-muted mb-0">No categories found.</p>
        ) : (
          <ul className="list-group list-group-flush">
            {visibleRecords.map((category) => (
              <li key={category.id}
                className="list-group-item d-flex flex-wrap justify-content-between align-items-center gap-2 px-0">
                <span>{category.name} <small className="text-muted">({category.type})</small></span>
                <div className="d-flex gap-2">
                  <button type="button" className="btn btn-sm btn-outline-primary"
                    onClick={() => {
                      setError("");
                      setEditingId(category.id);
                      setName(category.name);
                      setType(category.type);
                    }}>
                    Edit
                  </button>
                  <button type="button" className="btn btn-sm btn-outline-danger"
                    onClick={() => deleteCategory(category)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}