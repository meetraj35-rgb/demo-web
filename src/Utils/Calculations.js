const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export function formatCurrency(amount) {
  return inrFormatter.format(amount);
}

export function summarizeTransactions(transactions) {
  let income = 0;
  let expenses = 0;

  for (const transaction of transactions) {
    const { type, amount } = transaction ?? {};

    if (!Number.isFinite(amount) || amount <= 0) {
      continue;
    }

    if (type === "income") {
      income += amount;
    } else if (type === "expense") {
      expenses += amount;
    }
  }

  return { income, expenses, balance: income - expenses };
}