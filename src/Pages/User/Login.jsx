import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { readUsers, saveCurrentUser, UserPanel } from './Register';

export default function Login() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const form = new FormData(event.currentTarget);
    const email = form.get('email').trim().toLowerCase();

    try {
      const user = readUsers().find(
        (account) => account.email.toLowerCase() === email
      );

      if (!user) {
        setError('Demo account not found. Register with this email first.');
        return;
      }

      saveCurrentUser(user);
      navigate('/dashboard', { replace: true });
    } catch {
      setError('The demo account could not be opened. Check your browser storage.');
    }
  }

  return (
    <UserPanel title="Login to Wealthify">
      {state?.registered && (
        <p className="alert alert-success" role="status">
          Account created. You can log in with your demo email.
        </p>
      )}
      {error && <p className="alert alert-danger" role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label className="form-label" htmlFor="login-email">Demo email</label>
        <input
          id="login-email"
          name="email"
          type="email"
          className="form-control mb-3"
          defaultValue={state?.email ?? ''}
          autoComplete="off"
          required
        />
        <button className="btn btn-success w-100 rounded-3" type="submit">
          Login
        </button>
      </form>

      <p className="mt-3 mb-0">
        New to Wealthify? <Link to="/register">Create a demo account</Link>
      </p>
    </UserPanel>
  );
}