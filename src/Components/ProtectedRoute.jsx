
import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { readCurrentUser } from "../Pages/User/Register";

export default function ProtectedRoute() {

  const navigate = useNavigate();

  let user = null;

  try {
    user = readCurrentUser();
  } catch {
    user = null;
  }

  if (!user) {
    return (
      <div
        className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
        style={{
          background: "rgba(15, 23, 42, 0.65)",
          backdropFilter: "blur(4px)",
          zIndex: 9999
        }}
      >

        <div
          className="bg-white shadow-lg text-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-required-title"
          style={{
            width: "420px",
            maxWidth: "100%",
            borderRadius: "20px"
          }}
        >

          {/* LOCK ICON */}

          <div
            className="d-flex align-items-center justify-content-center mx-auto mb-3"
            style={{
              width: "85px",
              height: "85px",
              background: "#D1FAE5",
              borderRadius: "50%"
            }}
          >
            <i
              className="bi bi-lock-fill"
              style={{
                fontSize: "40px",
                color: "#047857"
              }}
            ></i>
          </div>

          {/* POPUP MESSAGE */}

          <h2
            id="login-required-title"
            style={{
              color: "#0F172A",
              fontWeight: "700"
            }}
          >
            Login Required!
          </h2>

          <p className="text-muted my-3">
            Please login first to access this
            feature of Wealthify.
          </p>

          {/* BUTTONS */}

          <div className="d-flex justify-content-center gap-3 mt-4">

            <button
              className="btn btn-outline-secondary"
              onClick={() => navigate("/", { replace: true })}
            >
              Cancel
            </button>

            <button
              className="btn"
              autoFocus
              style={{
                background: "#6EE7B7",
                color: "#0F172A",
                fontWeight: "600",
                borderRadius: "8px"
              }}
              onClick={() => navigate("/login", { replace: true })}
            >
              <i className="bi bi-box-arrow-in-right me-2"></i>
              Login Now
            </button>

          </div>

        </div>

      </div>
    );
  }

  return <Outlet key={user.id} />;
}
