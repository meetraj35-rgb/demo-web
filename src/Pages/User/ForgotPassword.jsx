
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthShell from "../../Components/AuthShell";
import { createTemporaryAuth } from "../../Utils/Supabase";

export default function ForgotPassword() {

  const navigate = useNavigate();
  const client = useRef(null);

  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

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

      // STEP 1: SEND OTP

      if (step === 1) {

        const { error } =
          await auth.resetPasswordForEmail(
            email.trim()
          );

        if (error) throw error;

        setStep(2);

        setMessage(
          "If this email has a registered account, " +
          "an OTP has been requested. Check your inbox."
        );

      }

      // STEP 2: VERIFY OTP

      else if (step === 2) {

        const { data, error } =
          await auth.verifyOtp({

            email: email.trim(),
            token: String(form.get("otp")).trim(),
            type: "recovery"

          });

        if (error) throw error;

        if (!data.session) {
          throw new Error(
            "OTP verification did not create a recovery session."
          );
        }

        setStep(3);

      }

      // STEP 3: RESET PASSWORD

      else {

        const password = String(form.get("password"));

        if (password !== form.get("confirm")) {

          throw new Error(
            "Passwords do not match."
          );

        }

        const { error } = await auth.updateUser({
          password
        });

        if (error) throw error;

        const { error: logoutError } =
          await auth.signOut();

        if (logoutError) {

          await auth.signOut({ scope: "local" });

          setStep(4);

          setMessage(
            "Password updated. Other sessions could not " +
            "be revoked; sign out on other devices."
          );

          return;

        }

        setStep(4);

        setMessage(
          "Your password has been reset successfully."
        );

      }

    } catch (err) {

      setError(
        err.message || "Unable to complete this step."
      );

    } finally {

      setBusy(false);

    }

  }

  return (

    <AuthShell
      title={
        [
          "",
          "Forgot Password?",
          "Verify Email OTP",
          "Create New Password",
          "Password Reset Successfully"
        ][step]
      }
      subtitle="Recover access to your Wealthify account."
    >

      {message && (

        <p className="alert alert-success" role="status">
          {message}
        </p>

      )}

      {error && (

        <p className="alert alert-danger" role="alert">
          {error}
        </p>

      )}

      {step < 4 ? (

        <form onSubmit={submit} key={step}>

          {/* EMAIL */}

          {step === 1 && (

            <>

              <label className="wf-auth-label" htmlFor="reset-email">
                Registered Email
              </label>

              <div className="wf-auth-input">

                <i className="bi bi-envelope" />

                <input
                  id="reset-email"
                  type="email"
                  placeholder="Enter Registered Email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

              </div>

            </>

          )}

          {/* OTP */}

          {step === 2 && (

            <>

              <label className="wf-auth-label" htmlFor="reset-otp">
                Enter 6-Digit OTP
              </label>

              <div className="wf-auth-input">

                <i className="bi bi-shield-lock" />

                <input
                  id="reset-otp"
                  name="otp"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  placeholder="Enter Email OTP"
                  required
                />

              </div>

            </>

          )}

          {/* NEW PASSWORD */}

          {step === 3 && (

            <>

              <label className="wf-auth-label" htmlFor="reset-password">
                New Password
              </label>

              <div className="wf-auth-input">

                <i className="bi bi-lock" />

                <input
                  id="reset-password"
                  name="password"
                  type="password"
                  placeholder="Minimum 8 Characters"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

              </div>

              <label className="wf-auth-label" htmlFor="reset-confirm">
                Confirm Password
              </label>

              <div className="wf-auth-input">

                <i className="bi bi-lock-fill" />

                <input
                  id="reset-confirm"
                  name="confirm"
                  type="password"
                  placeholder="Confirm New Password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

              </div>

            </>

          )}

          <button
            type="submit"
            className="wf-auth-submit"
            disabled={busy}
          >

            {busy
              ? "Please wait..."
              : [
                  "",
                  "Send OTP",
                  "Verify OTP",
                  "Reset Password"
                ][step]}

          </button>

        </form>

      ) : (

        <button
          className="wf-auth-submit"
          onClick={() =>
            navigate("/login", {
              replace: true,
              state: {
                reset: true,
                email
              }
            })
          }
        >
          Back to Login
        </button>

      )}

      {step === 2 && (

        <button
          type="button"
          className="btn btn-link mt-2"
          disabled={busy}
          onClick={() => {
            setStep(1);
            setError("");
            setMessage("");
          }}
        >
          Change Email / Resend OTP
        </button>

      )}

      {step !== 4 && (

        <p className="wf-auth-switch">

          <Link to="/login">
            Back to Login
          </Link>

        </p>

      )}

    </AuthShell>

  );
}
