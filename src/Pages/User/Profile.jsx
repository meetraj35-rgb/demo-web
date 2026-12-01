import { useState } from "react";
import { useFinance } from "../../Context/Financecontext";
import { supabase } from "../../Utils/Supabase";
import { UserPanel } from "./Register";

export default function Profile() {
  const { currentUser: user } = useFinance();
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);
  if (!user) return null;
  async function handleSubmit(e) {
    e.preventDefault(); setBusy(true); setMessage(null);
    const name = String(new FormData(e.currentTarget).get("name")).trim();
    try {
      if (name.length < 2) throw new Error("Enter at least two characters.");
      const { error } = await supabase.auth.updateUser({ data: { name } });
      if (error) throw error;
      setMessage({ type: "success", text: "Profile saved." });
    } catch (err) { setMessage({ type: "danger", text: err.message }); }
    finally { setBusy(false); }
  }
  return <UserPanel title="Your profile">
    {message && <p className={`alert alert-${message.type}`} role="status">{message.text}</p>}
    <form onSubmit={handleSubmit}>
      <label className="form-label" htmlFor="profile-name">Name</label><input id="profile-name" name="name" className="form-control mb-3" defaultValue={user.name} maxLength={80} required />
      <label className="form-label" htmlFor="profile-email">Email</label><input id="profile-email" className="form-control mb-3" value={user.email} readOnly />
      <button className="btn btn-success rounded-3" disabled={busy}>Save profile</button>
    </form>
  </UserPanel>;
}
