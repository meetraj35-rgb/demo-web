import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFinance } from "../../Context/Financecontext";
import { supabase } from "../../Utils/Supabase";
import { UserPanel } from "./Register";

export default function Setting() {
  const navigate = useNavigate();
  const { currentUser: user } = useFinance();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (!user) return null;
  async function handleLogout() {
    setBusy(true); setError("");
    try {
      const { error } = await supabase.auth.signOut({ scope: "local" });
      if (error) throw error;
      navigate("/login", { replace: true });
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <UserPanel title="Account settings">
    <p>Signed in as <strong>{user.email}</strong>.</p>
    {error && <p className="alert alert-danger" role="alert">{error}</p>}
    <button type="button" className="btn btn-outline-danger rounded-3" disabled={busy} onClick={handleLogout}>Logout</button>
  </UserPanel>;
}
