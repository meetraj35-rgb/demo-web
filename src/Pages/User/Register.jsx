
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthShell from "../../Components/AuthShell";
import { createTemporaryAuth } from "../../Utils/Supabase";

// COMMON USER PANEL

export function UserPanel({ title, children }) {
  return (
    <div className="container py-4">
      <div
        className="card shadow-sm mx-auto rounded-3"
        style={{ maxWidth: "32rem" }}
      >
        <div className="card-body p-4">
          <h1 className="h3 mb-3">{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Register() {

  const navigate = useNavigate();
  const client = useRef(null);

  const [email, setEmail] = useState("");
  const [step, setStep] = useState("register");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {

    event.preventDefault();

    if (busy) return;

    const form = new FormData(event.currentTarget);

    setBusy(true);
    setError("");
    setMessage("");

    try {

      if (!client.current) {
        client.current = createTemporaryAuth();
      }

      const auth = client.current.auth;

      // CREATE ACCOUNT

      if (step === "register") {

        const name = String(form.get("name")).trim();
        const password = String(form.get("password"));

        if (name.length < 2) {
          throw new Error("Enter a valid name.");
        }

        if (password !== form.get("confirm")) {
          throw new Error("Passwords do not match.");
        }

        const { data, error } = await auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { name }
          }
        });

        if (error) throw error;

        if (data.session) {

          await auth.signOut({ scope: "local" });

          navigate("/login", {
            replace: true,
            state: {
              registered: true,
              email
            }
          });

        } else {

          setStep("verify");

        }

      } else {

        // VERIFY EMAIL OTP

        const { error } = await auth.verifyOtp({
          email: email.trim(),
          token: String(form.get("otp")).trim(),
          type: "email"
        });

        if (error) throw error;

        await auth.signOut({ scope: "local" });

        navigate("/login", {
          replace: true,
          state: {
            registered: true,
            email
          }
        });

      }

    } catch (err) {

      setError(err.message || "Registration failed.");

    } finally {

      setBusy(false);

    }
  }

  async function resendOTP() {

    setBusy(true);
    setError("");
    setMessage("");

    try {

      const { error } =
        await client.current.auth.resend({
          type: "signup",
          email: email.trim()
        });

      if (error) throw error;

      setMessage("New code requested. Check your email.");

    } catch (err) {

      setError(err.message);

    } finally {

      setBusy(false);

    }
  }

  return (

    <AuthShell
      title={
        step === "register"
          ? "Create Your Account"
          : "Verify Your Email"
      }
      subtitle={
        step === "register"
          ? "Start your financial journey."
          : `Enter the OTP sent to ${email}.`
      }
    >

      {error && (
        <p className="alert alert-danger" role="alert">
          {error}
        </p>
      )}

      {message && (
        <p className="alert alert-success" role="status">
          {message}
        </p>
      )}

      <form onSubmit={submit} key={step}>

        {step === "register" ? (

          <>

            <label className="wf-auth-label" htmlFor="reg-name">
              Full Name
            </label>

            <div className="wf-auth-input">

              <i className="bi bi-person" />

              <input
                id="reg-name"
                name="name"
                placeholder="Enter Full Name"
                autoComplete="name"
                maxLength={80}
                required
              />

            </div>

            <label className="wf-auth-label" htmlFor="reg-email">
              Email Address
            </label>

            <div className="wf-auth-input">

              <i className="bi bi-envelope" />

              <input
                id="reg-email"
                type="email"
                placeholder="Enter Email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>

            <label className="wf-auth-label" htmlFor="reg-password">
              Password
            </label>

            <div className="wf-auth-input">

              <i className="bi bi-lock" />

              <input
                id="reg-password"
                name="password"
                type="password"
                placeholder="Minimum 8 Characters"
                autoComplete="new-password"
                minLength={8}
                required
              />

            </div>

            <label className="wf-auth-label" htmlFor="reg-confirm">
              Confirm Password
            </label>

            <div className="wf-auth-input">

              <i className="bi bi-lock-fill" />

              <input
                id="reg-confirm"
                name="confirm"
                type="password"
                placeholder="Confirm Password"
                autoComplete="new-password"
                minLength={8}
                required
              />

            </div>

          </>

        ) : (

          <>

            <label className="wf-auth-label" htmlFor="reg-otp">
              Enter 8-Digit OTP
            </label>

            <div className="wf-auth-input">

              <i className="bi bi-shield-check" />

              <input
                id="reg-otp"
                name="otp"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{8}"
                maxLength={8}
                minLength={8}
                placeholder="Enter OTP"
                required
              />

            </div>

          </>

        )}

        <button
          className="wf-auth-submit"
          type="submit"
          disabled={busy}
        >

          {busy
            ? "Please wait..."
            : step === "register"
            ? "Register"
            : "Verify Email"}

        </button>

      </form>

      {step === "verify" && (

        <button
          type="button"
          className="btn btn-link mt-2"
          disabled={busy}
          onClick={resendOTP}
        >
          Resend OTP
        </button>

      )}

      <p className="wf-auth-switch">

        Already registered?{" "}

        <Link to="/login">
          Login Now
        </Link>

      </p>

    </AuthShell>

  );
}
