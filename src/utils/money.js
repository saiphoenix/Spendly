// 120000 -> "₹1,20,000" and 50.5 -> "₹50.50"
export function formatMoney(amount) {
  const [whole, paise] = Math.abs(amount).toFixed(2).split(".");
  const last3 = whole.slice(-3);
  const rest = whole.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  const text = rest ? `${rest},${last3}` : last3;
  return `${amount < 0 ? "-" : ""}₹${text}${paise === "00" ? "" : `.${paise}`}`;
}

// Adds in paise, so 0.1 + 0.2 gives exactly 0.3
export function sumAmounts(expenses) {
  return expenses.reduce((sum, e) => sum + Math.round(e.amount * 100), 0) / 100;
}