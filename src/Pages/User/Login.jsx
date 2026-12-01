
import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate
} from "react-router-dom";

import AuthShell from "../../Components/AuthShell";
import { supabase } from "../../Utils/Supabase";

export default function Login() {

  const navigate = useNavigate();
  const { state } = useLocation();

  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(null);

  const [remember, setRemember] = useState(() => {
    try {
      return !!localStorage.getItem(
        "wealthify_remember_email"
      );
    } catch {
      return false;
    }
  });

  const [email, setEmail] = useState(() => {
    try {
      return state?.email ??
        localStorage.getItem(
          "wealthify_remember_email"
        ) ?? "";
    } catch {
      return state?.email ?? "";
    }
  });

  // LOGIN FUNCTION

  async function handleSubmit(event) {

    event.preventDefault();

    if (busy) return;

    setError("");
    setBusy(true);

    const password = new FormData(
      event.currentTarget
    ).get("password");

    try {

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        });

      if (error) throw error;

      const user = data.user;

      try {
        if (remember) {
          localStorage.setItem(
            "wealthify_remember_email",
            user.email
          );
        } else {
          localStorage.removeItem(
            "wealthify_remember_email"
          );
        }
      } catch {
        // Optional email preference
      }

      setSuccess(
        user.user_metadata?.name || user.email
      );

    } catch (err) {

      setError(
        err.message || "Unable to login."
      );

    } finally {

      setBusy(false);

    }
  }

  return (

    <AuthShell
      title="Login to Your Account"
      subtitle="Welcome back! Please login to continue."
    >

      {state?.registered && (
        <p className="alert alert-success">
          Account created. You can login now.
        </p>
      )}

      {state?.reset && (
        <p className="alert alert-success">
          Password updated. Please login.
        </p>
      )}

      {error && (
        <p className="alert alert-danger" role="alert">
          {error}
        </p>
      )}

      {/* THANK YOU POPUP */}

      {success ? (

        <div
          className="wf-auth-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-success-title"
        >

          <div className="wf-auth-success wf-auth-success-card">

            <i className="bi bi-check-circle-fill" />

            <h2 id="login-success-title">
              Thank You for Login!
            </h2>

            <p>
              Welcome, {success}. You have successfully
              logged in to Wealthify.
            </p>

            <button
              type="button"
              autoFocus
              className="wf-auth-submit"
              onClick={() =>
                navigate("/dashboard", {
                  replace: true
                })
              }
            >
              Go to Dashboard
              <i className="bi bi-arrow-right" />
            </button>

          </div>

        </div>

      ) : (

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}

          <label
            className="wf-auth-label"
            htmlFor="login-email"
          >
            Email Address
          </label>

          <div className="wf-auth-input">

            <i className="bi bi-person" />

            <input
              id="login-email"
              name="email"
              type="email"
              placeholder="Enter Email Address"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          {/* PASSWORD */}

          <label
            className="wf-auth-label"
            htmlFor="login-password"
          >
            Password
          </label>

          <div className="wf-auth-input">

            <i className="bi bi-lock" />

            <input
              id="login-password"
              name="password"
              type={show ? "text" : "password"}
              placeholder="Enter Password"
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="wf-auth-eye"
              aria-label={
                show ? "Hide password" : "Show password"
              }
              onClick={() => setShow(!show)}
            >
              <i
                className={`bi bi-${
                  show ? "eye" : "eye-slash"
                }`}
              />
            </button>

          </div>

          {/* REMEMBER AND FORGOT */}

          <div className="wf-auth-options">

            <label>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) =>
                  setRemember(e.target.checked)
                }
              />

              Remember Email
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>

          </div>

          <button
            className="wf-auth-submit"
            disabled={busy}
            type="submit"
          >

            <i className="bi bi-box-arrow-in-right" />

            {busy ? "Logging in..." : "Login"}

          </button>

          <div className="wf-auth-divider">
            OR
          </div>

          <p className="wf-auth-switch">

            Don't have an account?{" "}

            <Link to="/register">
              Register Now
            </Link>

          </p>

        </form>

      )}

    </AuthShell>

  );
}
