
import React from "react";

import {
  Outlet,
  useNavigate
} from "react-router-dom";

import { useFinance } from "../Context/Financecontext";

export default function ProtectedRoute() {

  const { currentUser, authLoading } = useFinance();

  const navigate = useNavigate();

  if (authLoading) {

    return <p role="status">Checking Login...</p>;

  }

  if (currentUser) {

    return <Outlet key={currentUser.id} />;

  }

  return (

    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
      style={{
        background: "rgba(15,23,42,.65)",
        backdropFilter: "blur(4px)",
        zIndex: 9999
      }}
    >

      <div
        className="bg-white shadow-lg rounded-4 p-4 text-center"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-required"
        style={{
          width: "420px",
          maxWidth: "100%"
        }}
      >

        <i className="bi bi-lock-fill text-success display-5" />

        <h2 id="login-required" className="h3 mt-3">
          Login Required!
        </h2>

        <p>
          Please login first to access
          this feature of Wealthify.
        </p>

        <div className="d-flex justify-content-center gap-3">

          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() =>
              navigate("/", { replace: true })
            }
          >
            Cancel
          </button>

          <button
            type="button"
            autoFocus
            className="btn btn-success"
            onClick={() =>
              navigate("/login", { replace: true })
            }
          >
            Login Now
          </button>

        </div>

      </div>

    </div>

  );
}
