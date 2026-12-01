import { Link } from 'react-router-dom';
import { readCurrentUser, readRecords } from './Register';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

export default function Dashboard() {
  let user;
  let transactions;

  try {
    user = readCurrentUser();

    if (!user) {
      return (
        <div className="container py-4">
          <h1 className="h3">Financial Dashboard</h1>
          <p>No active demo user. Log in to view your transactions.</p>
          <Link to="/login" className="btn btn-success rounded-3">Login</Link>
        </div>
      );
    }

    transactions = readRecords('wealthify_transactions').filter(
      (entry) =>
        entry?.userId === user.id &&
        (entry.type === 'income' || entry.type === 'expense') &&
        Number.isFinite(entry.amount) &&
        entry.amount > 0
    );
  } catch {
    return (
      <div className="container py-4">
        <h1 className="h3">Financial Dashboard</h1>
        <p className="alert alert-danger" role="alert">
          Wealthify could not read the saved dashboard data.
        </p>
      </div>
    );
  }

  const totals = transactions.reduce(
    (sum, entry) => {
      sum[entry.type] += Math.round(entry.amount * 100);
      return sum;
    },
    { income: 0, expense: 0 }
  );

  const cards = [
    { label: 'Total income', value: totals.income },
    { label: 'Total expenses', value: totals.expense },
    { label: 'Net balance', value: totals.income - totals.expense },
  ];
  const largestTotal = Math.max(totals.income, totals.expense, 1);
  const recent = [...transactions]
    .sort((first, second) => String(second.date).localeCompare(String(first.date)))
    .slice(0, 5);

  return (
    <div className="container py-4">
      <h1 className="h3">Financial Dashboard</h1>
      <p className="text-secondary">Welcome, {user.name}.</p>

      <div className="row g-3 mb-4">
        {cards.map(({ label, value }) => (
          <div key={label} className="col-sm-6 col-lg-4">
            <div className="card h-100 rounded-3 shadow-sm">
              <div className="card-body">
                <h2 className="h6 text-secondary">{label}</h2>
                <p className="fs-4 fw-bold mb-0">{currency.format(value / 100)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {transactions.length > 0 && (
        <section className="card rounded-3 mb-4">
          <div className="card-body">
            <h2 className="h5">Income vs expenses</h2>
            {[
              { label: 'Income', value: totals.income, color: 'bg-success' },
              { label: 'Expenses', value: totals.expense, color: 'bg-danger' },
            ].map(({ label, value, color }) => (
              <div key={label} className="mt-3">
                <p className="small mb-1">{label} · {currency.format(value / 100)}</p>
                <div className="progress" aria-hidden="true">
                  <div
                    className={`progress-bar ${color}`}
                    style={{ width: `${value / largestTotal * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="card rounded-3">
        <div className="card-body">
          <h2 className="h5">Recent transactions</h2>
          {recent.length === 0 ? (
            <p className="text-secondary mb-0">No transactions saved for this account yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">Title</th>
                    <th scope="col">Type</th>
                    <th scope="col" className="text-end">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((entry) => (
                    <tr key={entry.id}>
                      <td>{entry.date}</td>
                      <td>{entry.title}</td>
                      <td className="text-capitalize">{entry.type}</td>
                      <td className="text-end">{currency.format(entry.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <div className="d-flex gap-2 mt-3">
        <Link to="/profile" className="btn btn-outline-secondary rounded-3">Profile</Link>
        <Link to="/settings" className="btn btn-outline-secondary rounded-3">Settings</Link>
      </div>
    </div>
  );
}