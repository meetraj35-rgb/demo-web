import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { clearCurrentUser, readCurrentUser, UserPanel } from './Register';

export default function Setting() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  let user;

  try {
    user = readCurrentUser();
  } catch {
    return (
      <UserPanel title="Account settings">
        <p className="alert alert-danger mb-0" role="alert">
          Wealthify could not read your saved session.
        </p>
      </UserPanel>
    );
  }

  if (!user) {
    return (
      <UserPanel title="Account settings">
        <Link to="/login">Log in to manage your session</Link>
      </UserPanel>
    );
  }

  function handleLogout() {
    try {
      clearCurrentUser();
      navigate('/login', { replace: true });
    } catch {
      setError('Could not clear your demo session. Please try again.');
    }
  }

  return (
    <UserPanel title="Account settings">
      <p>Signed in as <strong>{user.email}</strong>.</p>
      {error && <p className="alert alert-danger" role="alert">{error}</p>}
      <button type="button" className="btn btn-outline-danger rounded-3" onClick={handleLogout}>
        Logout
      </button>
    </UserPanel>
  );
}