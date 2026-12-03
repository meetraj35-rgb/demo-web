
import React, { useEffect, useState } from "react";
import { supabase } from "../../Utils/Supabase";
import "../../Styles/Profile.css";

export default function Profile() {

  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatar, setAvatar] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ==============================
  // GET USER FROM SUPABASE
  // ==============================

  useEffect(() => {

    async function getProfile() {

      try {

        const { data, error } =
          await supabase.auth.getUser();

        if (error) throw error;

        if (data.user) {

          const currentUser = data.user;
          const metadata = currentUser.user_metadata || {};

          setUser(currentUser);

          setName(
            metadata.name ||
            metadata.full_name ||
            ""
          );

          setEmail(currentUser.email || "");

          setAvatar(
            metadata.avatar_url ||
            metadata.picture ||
            ""
          );

        }

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }

    }

    getProfile();

  }, []);

  // ==============================
  // USER INITIALS
  // ==============================

  const initials = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "U";

  // ==============================
  // UPDATE PROFILE
  // ==============================

  async function handleSave(e) {

    e.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    try {

      if (!name.trim()) {
        throw new Error("Please enter your full name.");
      }

      const { data, error } =
        await supabase.auth.updateUser({

          data: {
            name: name.trim(),
            full_name: name.trim()
          }

        });

      if (error) throw error;

      setUser(data.user);
      setName(name.trim());

      setMessage("Profile updated successfully!");

    } catch (err) {

      setError(err.message);

    } finally {

      setSaving(false);

    }

  }

  // ==============================
  // LOADING SCREEN
  // ==============================

  if (loading) {

    return (

      <div className="wf-profile-loading">

        <div
          className="spinner-border text-success"
          role="status"
        />

        <p>Loading your profile...</p>

      </div>

    );

  }

  if (!user) {

    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          {error || "Please login to view your profile."}
        </div>
      </div>
    );

  }

  return (

    <section className="wf-profile-page">

      <div className="wf-profile-wrapper">

        <div className="wf-profile-card">

          {/* PROFILE BANNER */}

          <div className="wf-profile-banner">

            <div className="wf-profile-top">

              <span>MY ACCOUNT</span>

              <i className="bi bi-shield-check"></i>

            </div>

            <div className="wf-profile-header">

              {/* Profile Photo */}

              <div className="wf-profile-avatar">

                {avatar ? (

                  <img
                    src={avatar}
                    alt="Profile"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatar("")}
                  />

                ) : (

                  initials

                )}

              </div>

              {/* Name and Email */}

              <div className="wf-profile-user-info">

                <h2>{name || "Wealthify User"}</h2>

                <p>
                  <i className="bi bi-envelope"></i>
                  {" "}{email}
                </p>

                <div className="wf-profile-badges">

                  {user.email_confirmed_at && (

                    <span>
                      <i className="bi bi-patch-check-fill"></i>
                      Email Verified
                    </span>

                  )}

                  <span>
                    <i className="bi bi-person-check-fill"></i>
                    Active Account
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* FEATURE CARDS */}

          <div className="wf-profile-stats">

            <div className="wf-profile-stat-box">

              <i className="bi bi-wallet2"></i>

              <h4>Finance</h4>

              <p>Manage your expenses smartly</p>

            </div>

            <div className="wf-profile-stat-box">

              <i className="bi bi-bar-chart-line-fill"></i>

              <h4>Growth</h4>

              <p>Track your financial progress</p>

            </div>

            <div className="wf-profile-stat-box">

              <i className="bi bi-bullseye"></i>

              <h4>Goals</h4>

              <p>Plan your savings and future</p>

            </div>

          </div>

          {/* EDIT PROFILE FORM */}

          <div className="wf-profile-form-card">

            <h3 className="wf-profile-form-title">

              <i className="bi bi-person-gear"></i>

              Edit Profile

            </h3>

            <p className="wf-profile-description">
              Manage your personal account information.
            </p>

            <hr />

            {message && (

              <div className="alert alert-success" role="status">

                <i className="bi bi-check-circle-fill me-2"></i>

                {message}

              </div>

            )}

            {error && (

              <div className="alert alert-danger" role="alert">
                {error}
              </div>

            )}

            <form onSubmit={handleSave}>

              {/* FULL NAME */}

              <div className="wf-profile-form-group">

                <label htmlFor="profile-name">
                  Full Name
                </label>

                <div className="wf-profile-input-box">

                  <i className="bi bi-person-fill"></i>

                  <input
                    id="profile-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter Full Name"
                    maxLength={100}
                    required
                  />

                </div>

              </div>

              {/* EMAIL ADDRESS */}

              <div className="wf-profile-form-group">

                <label htmlFor="profile-email">
                  Email Address
                </label>

                <div className="wf-profile-input-box">

                  <i className="bi bi-envelope-fill"></i>

                  <input
                    id="profile-email"
                    type="email"
                    value={email}
                    readOnly
                  />

                  <i className="bi bi-lock-fill"></i>

                </div>

                <small className="wf-profile-note">
                  Email address cannot be changed here.
                </small>

              </div>

              {/* ACCOUNT PROVIDER */}

              <div className="wf-profile-form-group">

                <label htmlFor="profile-provider">
                  Login Provider
                </label>

                <div className="wf-profile-input-box">

                  <i className={
                    user.app_metadata?.provider === "google"
                      ? "bi bi-google"
                      : "bi bi-shield-lock"
                  }></i>

                  <input
                    id="profile-provider"
                    type="text"
                    value={
                      user.app_metadata?.provider === "google"
                        ? "Google Account"
                        : "Email Account"
                    }
                    readOnly
                  />

                </div>

              </div>

              {/* SAVE BUTTON */}

              <button
                type="submit"
                className="wf-profile-save-btn"
                disabled={saving}
              >

                <i className="bi bi-check-circle-fill"></i>

                {saving ? "Saving..." : "Save Profile"}

              </button>

            </form>

          </div>

        </div>

      </div>

    </section>

  );

}
