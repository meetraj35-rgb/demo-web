import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container py-4">
      <section
        className="p-4 p-md-5 text-white"
        style={{ backgroundColor: '#0F172A', borderRadius: 12 }}
      >
        <p className="fw-semibold mb-2" style={{ color: '#6EE7B7' }}>
          Wealthify
        </p>
        <h1 className="display-5 fw-bold">
          Manage Money. Build Wealth. Secure Your Future.
        </h1>
        <p className="lead mb-4">
          Track your income, expenses, budgets and savings goals in one place.
        </p>

        <div className="d-flex flex-wrap gap-2">
          <Link
            to="/register"
            className="btn fw-semibold"
            style={{ backgroundColor: '#10B981', color: '#0F172A', borderRadius: 8 }}
          >
            Create demo account
          </Link>
          <Link to="/login" className="btn btn-outline-light rounded-3">
            Login
          </Link>
        </div>
      </section>

      <section className="row g-3 mt-3" aria-label="Wealthify features">
        {[
          ['bi-wallet2', 'Track spending', 'Record income and expenses.'],
          ['bi-pie-chart', 'Plan your budget', 'See where your money goes.'],
          ['bi-bullseye', 'Set savings goals', 'Track progress toward your goals.'],
        ].map(([icon, title, description]) => (
          <div className="col-md-4" key={title}>
            <div className="card h-100 rounded-3 shadow-sm">
              <div className="card-body">
                <i className={`bi ${icon} text-success fs-4`} aria-hidden="true" />
                <h2 className="h5 mt-2">{title}</h2>
                <p className="text-secondary mb-0">{description}</p>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}