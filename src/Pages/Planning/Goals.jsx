
import React, { useState, useEffect } from "react";
import "../../Styles/Planning.css";

export default function Goals() {
  const [goals, setGoals] = useState(() =>
    JSON.parse(localStorage.getItem("wealthify_goals") || "[]")
  );

  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "wealthify_goals",
      JSON.stringify(goals)
    );
  }, [goals]);

  const addGoal = (e) => {
    e.preventDefault();

    if (
      !name.trim() ||
      Number(target) <= 0 ||
      Number(saved) < 0
    ) return;

    setGoals([
      ...goals,
      {
        id: crypto.randomUUID(),
        name: name.trim(),
        target: Number(target),
        saved: Number(saved)
      }
    ]);

    setName("");
    setTarget("");
    setSaved("");
  };

  const updateGoal = (id) => {
    const value = window.prompt("Enter additional saved amount:");

    if (value === null) return;

    const amount = Number(value);

    if (!Number.isFinite(amount) || amount <= 0) return;

    setGoals(
      goals.map((goal) =>
        goal.id === id
          ? { ...goal, saved: goal.saved + amount }
          : goal
      )
    );
  };

  const deleteGoal = (id) => {
    if (window.confirm("Delete this goal?")) {
      setGoals(goals.filter((goal) => goal.id !== id));
    }
  };

  return (
    <div className="planning-page">
      <h2>Financial Goals</h2>
      <p className="planning-subtitle">
        Set targets and achieve your dreams.
      </p>

      <div className="planning-card">
        <h4>Create New Goal</h4>

        <form onSubmit={addGoal}>
          <label>Goal Name</label>
          <input
            className="form-control"
            placeholder="Buy a Laptop"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Target Amount (₹)</label>
          <input
            type="number"
            className="form-control"
            min="1"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            required
          />

          <label>Already Saved (₹)</label>
          <input
            type="number"
            className="form-control"
            min="0"
            value={saved}
            onChange={(e) => setSaved(e.target.value)}
            required
          />

          <button className="planning-btn mt-3">
            Create Goal
          </button>
        </form>
      </div>

      <div className="planning-grid mt-4">
        {goals.map((goal) => {
          const progress = Math.min(
            (goal.saved / goal.target) * 100, 100
          );

          return (
            <div className="planning-card" key={goal.id}>
              <div className="planning-card-heading">
                <h4>
                  <i className="bi bi-bullseye me-2"></i>
                  {goal.name}
                </h4>

                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => deleteGoal(goal.id)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>

              <p>Target: ₹{goal.target.toLocaleString("en-IN")}</p>
              <p>Saved: ₹{goal.saved.toLocaleString("en-IN")}</p>

              <div className="progress">
                <div
                  className="progress-bar"
                  style={{ width: `${progress}%` }}
                  role="progressbar"
                  aria-label="Goal progress"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                ></div>
              </div>

              <p className="planning-positive mt-2">
                {progress.toFixed(1)}% Completed
              </p>

              <button
                className="planning-btn"
                onClick={() => updateGoal(goal.id)}
              >
                Add Progress
              </button>
            </div>
          );
        })}
      </div>

      {goals.length === 0 && (
        <p className="planning-empty">No financial goals yet.</p>
      )}
    </div>
  );
}

