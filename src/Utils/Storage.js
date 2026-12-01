export const STORAGE_KEYS = Object.freeze({
  users: "wealthify_users",
  currentUser: "wealthify_current_user",
  transactions: "wealthify_transactions",
  categories: "wealthify_categories",
  budgets: "wealthify_budgets",
  savings: "wealthify_savings",
  goals: "wealthify_goals",
  investments: "wealthify_investments",
});

export function readStorage(key, fallback) {
  const storedValue = window.localStorage.getItem(key);
  return storedValue === null ? fallback : JSON.parse(storedValue);
}

export function writeStorage(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}