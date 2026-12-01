import { useState } from 'react';
import { Link } from 'react-router-dom';
import { readCurrentUser, readUsers, saveUsers, UserPanel } from './Register';

export default function Profile() {
  const [message, setMessage] = useState(null);
  let user;

  try {
    user = readCurrentUser();
  } catch {
    return (
      <UserPanel title="Your profile">
        <p className="alert alert-danger mb-0" role="alert">
          Wealthify could not read your saved profile.
        </p>
      </UserPanel>
    );
  }

  if (!user) {
    return (
      <UserPanel title="Your profile">
        <Link to="/login">Log in to view your profile</Link>
      </UserPanel>
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get('name').trim();

    if (name.length < 2) {
      setMessage({ type: 'danger', text: 'Enter at least two characters.' });
      return;
    }

    try {
      const users = readUsers();
      saveUsers(users.map((account) => (
        account.id === user.id ? { ...account, name } : account
      )));
      setMessage({ type: 'success', text: 'Profile saved.' });
    } catch {
      setMessage({ type: 'danger', text: 'Profile could not be saved.' });
    }
  }

  return (
    <UserPanel title="Your profile">
      {message && (
        <p className={`alert alert-${message.type}`} role="status">{message.text}</p>
      )}

      <form onSubmit={handleSubmit}>
        <label className="form-label" htmlFor="profile-name">Name</label>
        <input
          id="profile-name"
          name="name"
          className="form-control mb-3"
          defaultValue={user.name}
          maxLength={80}
          required
        />

        <label className="form-label" htmlFor="profile-email">Demo email</label>
        <input
          id="profile-email"
          className="form-control mb-3"
          value={user.email}
          readOnly
        />

        <button type="submit" className="btn btn-success rounded-3">Save profile</button>
      </form>
    </UserPanel>
  );
}