import { Link } from 'react-router-dom';
import '../../Styles/User.css';

const features = [
  {
    icon: 'bi-wallet2',
    title: 'Track income and expenses',
    description: 'See where your money comes from and where it goes.',
  },
  {
    icon: 'bi-pie-chart',
    title: 'Plan your budget',
    description: 'Set spending limits and review your monthly progress.',
  },
  {
    icon: 'bi-bullseye',
    title: 'Save for your goals',
    description: 'Track your progress toward the things you want to save for.',
  },
];

export default function Home() {
  return (
    <main className="wealthify-home">
      <section className="wealthify-home__hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <p className="wealthify-home__brand">Wealthify</p>
              <h1>Manage Money. Build Wealth. Secure Your Future.</h1>
              <p className="wealthify-home__description">
                Track your income, manage your monthly budget, and work toward
                your savings goals in one place.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Link
                  className="btn wealthify-home__button wealthify-home__button--primary"
                  to="/register"
                >
                  Create Account
                </Link>
                <Link
                  className="btn wealthify-home__button wealthify-home__button--outline"
                  to="/login"
                >
                  Login
                </Link>
              </div>
            </div>

            <div className="col-lg-5">
              <aside
                className="wealthify-home__preview"
                aria-labelledby="wealthify-preview-title"
              >
                <p className="wealthify-home__muted mb-1">Sample monthly summary</p>
                <h2 id="wealthify-preview-title">Available balance</h2>
                <p className="wealthify-home__balance">₹14,500</p>

                <dl className="wealthify-home__totals mb-0">
                  <div>
                    <dt>Income</dt>
                    <dd>₹30,000</dd>
                  </div>
                  <div>
                    <dt>Expenses</dt>
                    <dd>₹15,500</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5" aria-labelledby="wealthify-features-title">
        <h2 id="wealthify-features-title" className="mb-4">
          What you can do with Wealthify
        </h2>

        <div className="row g-4">
          {features.map((feature) => (
            <div className="col-md-6 col-lg-4" key={feature.title}>
              <article className="wealthify-home__feature h-100">
                <i
                  className={`bi ${feature.icon} wealthify-home__icon`}
                  aria-hidden="true"
                />
                <h3>{feature.title}</h3>
                <p className="wealthify-home__muted mb-0">
                  {feature.description}
                </p>
              </article>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}