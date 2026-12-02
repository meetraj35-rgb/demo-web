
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

      // ============================
      // STEP 1: SEND EMAIL OTP
      // ============================

      if (step === 1) {

        const { error } =
          await auth.resetPasswordForEmail(
            email.trim()
          );

        if (error) throw error;

        setStep(2);

        setMessage(
          "If your email is registered, an OTP has been requested. Please check your inbox."
        );

      }

      // ============================
      // STEP 2: VERIFY 8-DIGIT OTP
      // ============================

      else if (step === 2) {

        const otp = String(form.get("otp")).trim();

        if (!/^[0-9]{8}$/.test(otp)) {
          throw new Error(
            "Please enter a valid 8-digit OTP."
          );
        }

        const { data, error } = await auth.verifyOtp({
          email: email.trim(),
          token: otp,
          type: "recovery"
        });

        if (error) throw error;

        if (!data.session) {
          throw new Error(
            "OTP verification failed. Please try again."
          );
        }

        setStep(3);

        setMessage(
          "OTP verified successfully. Create your new password."
        );

      }

      // ============================
      // STEP 3: RESET PASSWORD
      // ============================

      else if (step === 3) {

        const password = String(form.get("password"));
        const confirm = String(form.get("confirm"));

        if (password.length < 8) {
          throw new Error(
            "Password must contain at least 8 characters."
          );
        }

        if (password !== confirm) {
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

        setStep(4);

        if (logoutError) {

          await auth.signOut({ scope: "local" });

          setMessage(
            "Password reset successfully. Please sign out on other devices."
          );

        } else {

          setMessage(
            "Your password has been reset successfully."
          );

        }

      }

    } catch (err) {

      setError(
        err.message || "Something went wrong. Please try again."
      );

    } finally {

      setBusy(false);

    }

  }

  // ============================
  // RESEND OTP
  // ============================

  async function resendOTP() {

    if (busy) return;

    setBusy(true);
    setError("");
    setMessage("");

    try {

      const { error } =
        await client.current.auth.resetPasswordForEmail(
          email.trim()
        );

      if (error) throw error;

      setMessage(
        "A new OTP has been requested. Please check your email."
      );

    } catch (err) {

      setError(
        err.message || "Unable to resend OTP."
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

      {/* SUCCESS MESSAGE */}

      {message && (

        <div className="alert alert-success" role="status">
          {message}
        </div>

      )}

      {/* ERROR MESSAGE */}

      {error && (

        <div className="alert alert-danger" role="alert">
          {error}
        </div>

      )}

      {step < 4 ? (

        <form onSubmit={submit} key={step}>

          {/* ============================
              STEP 1: EMAIL ADDRESS
          ============================ */}

          {step === 1 && (

            <>

              <label
                className="wf-auth-label"
                htmlFor="reset-email"
              >
                Registered Email Address
              </label>

              <div className="wf-auth-input">

                <i className="bi bi-envelope" />

                <input
                  id="reset-email"
                  type="email"
                  placeholder="Enter Registered Email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />

              </div>

            </>

          )}

          {/* ============================
              STEP 2: ENTER 8-DIGIT OTP
          ============================ */}

          {step === 2 && (

            <>

              <p className="text-center text-muted">

                Enter the 8-digit OTP sent to

                <br />

                <strong>{email}</strong>

              </p>

              <label
                className="wf-auth-label"
                htmlFor="reset-otp"
              >
                Enter 8-Digit OTP
              </label>

              <div className="wf-auth-input">

                <i className="bi bi-shield-lock" />

                <input
                  id="reset-otp"
                  name="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{8}"
                  minLength={8}
                  maxLength={8}
                  placeholder="Enter 8-Digit OTP"
                  onChange={(e) => {
                    e.target.value =
                      e.target.value
                        .replace(/[^0-9]/g, "")
                        .slice(0, 8);
                  }}
                  required
                />

              </div>

            </>

          )}

          {/* ============================
              STEP 3: NEW PASSWORD
          ============================ */}

          {step === 3 && (

            <>

              <label
                className="wf-auth-label"
                htmlFor="reset-password"
              >
                New Password
              </label>

              <div className="wf-auth-input">

                <i className="bi bi-lock" />

                <input
                  id="reset-password"
                  name="password"
                  type="password"
                  placeholder="Enter New Password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

              </div>

              <label
                className="wf-auth-label"
                htmlFor="reset-confirm"
              >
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

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            className="wf-auth-submit"
            disabled={busy}
          >

            {busy ? (

              "Please wait..."

            ) : (

              <>

                <i
                  className={`bi bi-${
                    step === 1
                      ? "send"
                      : step === 2
                      ? "shield-check"
                      : "key"
                  }`}
                />

                {[
                  "",
                  "Send OTP",
                  "Verify OTP",
                  "Reset Password"
                ][step]}

              </>

            )}

          </button>

        </form>

      ) : (

        /* ============================
           STEP 4: RESET SUCCESSFUL
        ============================ */

        <div className="text-center">

          <i
            className="bi bi-check-circle-fill"
            style={{
              fontSize: "75px",
              color: "#10B981"
            }}
          />

          <h3 className="mt-3">
            Password Changed!
          </h3>

          <p className="text-muted">

            Your password has been updated.
            You can now login with your new password.

          </p>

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

            <i className="bi bi-box-arrow-in-right" />

            Login Now

          </button>

        </div>

      )}

      {/* RESEND OTP */}

      {step === 2 && (

        <div className="text-center mt-3">

          <p className="text-muted mb-1">
            Didn't receive the OTP?
          </p>

          <button
            type="button"
            className="btn btn-link"
            disabled={busy}
            onClick={resendOTP}
            style={{
              color: "#047857",
              fontWeight: "600",
              textDecoration: "none"
            }}
          >
            Resend OTP
          </button>

          <button
            type="button"
            className="btn btn-link"
            disabled={busy}
            onClick={() => {
              setStep(1);
              setError("");
              setMessage("");
            }}
          >
            Change Email
          </button>

        </div>

      )}

      {/* BACK TO LOGIN */}

      {step !== 4 && (

        <p className="wf-auth-switch">

          <Link to="/login">

            <i className="bi bi-arrow-left" />

            {" "}Back to Login

          </Link>

        </p>

      )}

    </AuthShell>

  );

}
