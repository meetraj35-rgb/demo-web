
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthShell from "../../Components/AuthShell";
import { supabase } from "../../Utils/Supabase";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // ==========================
  // EMAIL PASSWORD LOGIN
  // ==========================

  async function handleLogin(e) {

    e.preventDefault();

    setLoading(true);
    setError("");

    try {

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        });

      if (error) throw error;

      if (!data.session) {
        throw new Error("Login failed.");
      }

      setSuccess(true);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }

  }

  // ==========================
  // GOOGLE LOGIN
  // ==========================

  async function handleGoogleLogin() {

    setGoogleLoading(true);
    setError("");

    try {

      sessionStorage.setItem(
        "wealthifyGoogleLogin",
        "1"
      );

      const { error } =
        await supabase.auth.signInWithOAuth({

          provider: "google",

          options: {

            redirectTo:
              window.location.origin +
              window.location.pathname,

            queryParams: {
              prompt: "select_account"
            }

          }

        });

      if (error) throw error;

    } catch (err) {

      sessionStorage.removeItem(
        "wealthifyGoogleLogin"
      );

      setError(err.message);
      setGoogleLoading(false);

    }

  }

  return (

    <AuthShell
      title="Welcome Back!"
      subtitle="Login to manage your finances."
    >

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleLogin}>

        {/* Email Address */}

        <label className="wf-auth-label">
          Email Address
        </label>

        <div className="wf-auth-input">

          <i className="bi bi-envelope" />

          <input
            type="email"
            placeholder="Enter Email Address"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

        </div>

        {/* Password */}

        <label className="wf-auth-label">
          Password
        </label>

        <div className="wf-auth-input">

          <i className="bi bi-lock" />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            className="btn border-0"
            aria-label={
              showPassword ? "Hide password" : "Show password"
            }
            onClick={() =>
              setShowPassword(!showPassword)
            }
          >

            <i className={
              showPassword
                ? "bi bi-eye-slash"
                : "bi bi-eye"
            } />

          </button>

        </div>

        {/* Forgot Password */}

        <div className="text-end mb-3">

          <Link
            to="/forgot-password"
            className="wf-forgot-link"
          >
            Forgot Password?
          </Link>

        </div>

        {/* Login Button */}

        <button
          type="submit"
          className="wf-auth-submit"
          disabled={loading || googleLoading}
        >

          <i className="bi bi-box-arrow-in-right" />

          {" "}

          {loading ? "Logging in..." : "Login"}

        </button>

      </form>

      {/* OR Divider */}

      <div className="wf-google-divider">
        <span></span>
        <p>OR</p>
        <span></span>
      </div>

      {/* Google Login Button */}

      <button
        type="button"
        className="wf-google-btn"
        onClick={handleGoogleLogin}
        disabled={googleLoading || loading}
      >

        <svg width="22" height="22" viewBox="0 0 48 48">

          <path
            fill="#4285F4"
            d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15z"
          />

          <path
            fill="#34A853"
            d="M24 44c5.5 0 10.1-1.8 13.5-4.5l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44z"
          />

          <path
            fill="#FBBC05"
            d="M12.6 27.9a12 12 0 0 1 0-7.8v-5.3H5.8a20 20 0 0 0 0 18.4z"
          />

          <path
            fill="#EA4335"
            d="M24 11.7c3 0 5.7 1 7.8 3.1l5.9-5.8A19.3 19.3 0 0 0 24 4 20 20 0 0 0 5.8 14.8l6.8 5.3A12 12 0 0 1 24 11.7z"
          />

        </svg>

        {googleLoading
          ? "Connecting to Google..."
          : "Continue with Google"}

      </button>

      {/* Register Link */}

      <p className="wf-auth-switch">

        Don't have an account?{" "}

        <Link to="/register">
          Register
        </Link>

      </p>

      {/* Login Successful Popup */}

      {success && (

        <div className="wf-login-overlay">

          <div
            className="wf-login-popup"
            role="dialog"
            aria-modal="true"
            aria-label="Login successful"
          >

            <i className="bi bi-check-circle-fill wf-success-icon" />

            <h2>Thank You!</h2>

            <h5>Login Successful</h5>

            <p>
              Welcome back to Wealthify.
              Start managing your finances.
            </p>

            <button
              className="wf-auth-submit"
              onClick={() =>
                navigate("/dashboard", {
                  replace: true
                })
              }
            >
              Go to Dashboard
            </button>

          </div>

        </div>

      )}

    </AuthShell>

  );

}
