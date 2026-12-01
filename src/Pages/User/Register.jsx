import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const USERS_KEY = 'wealthify_users';
const CURRENT_USER_KEY = 'wealthify_current_user';

export function readRecords(key) {
  const records = JSON.parse(localStorage.getItem(key) ?? '[]');

  if (!Array.isArray(records)) {
    throw new Error('Invalid saved records');
  }

  return records;
}

export function readUsers() {
  return readRecords(USERS_KEY);
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function readCurrentUser() {
  const session = JSON.parse(localStorage.getItem(CURRENT_USER_KEY) ?? 'null');

  if (session === null) {
    return null;
  }

  return readUsers().find((user) => user.id === session.id) ?? null;
}

export function saveCurrentUser({ id, name, email }) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ id, name, email }));
}

export function clearCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function UserPanel({ title, children }) {
  return (
    <div className="container py-4">
      <div
        className="card shadow-sm mx-auto"
        style={{ maxWidth: '32rem', borderRadius: 12 }}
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
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const form = new FormData(event.currentTarget);
    const name = form.get('name').trim();
    const email = form.get('email').trim().toLowerCase();

    if (name.length < 2) {
      setError('Enter a demo name with at least two characters.');
      return;
    }

    try {
      const users = readUsers();

      if (users.some((user) => user.email.toLowerCase() === email)) {
        setError('An account with this email already exists. Please log in.');
        return;
      }

      const user = { id: crypto.randomUUID(), name, email };
      saveUsers([...users, user]);
      navigate('/login', { state: { registered: true, email } });
    } catch {
      setError('The demo account could not be saved. Check your browser storage.');
    }
  }

  return (
    <UserPanel title="Create a Wealthify demo account">
      <p className="text-secondary">
        Use a sample name and email such as student@example.com.
      </p>

      {error && <p className="alert alert-danger" role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label className="form-label" htmlFor="register-name">Name</label>
        <input
          id="register-name"
          name="name"
          className="form-control mb-3"
          autoComplete="off"
          maxLength={80}
          required
        />

        <label className="form-label" htmlFor="register-email">Demo email</label>
        <input
          id="register-email"
          name="email"
          type="email"
          className="form-control mb-3"
          autoComplete="off"
          maxLength={254}
          required
        />

        <button className="btn btn-success w-100 rounded-3" type="submit">
          Create account
        </button>
      </form>

      <p className="mt-3 mb-0">Already registered? <Link to="/login">Login</Link></p>
    </UserPanel>
  );
}