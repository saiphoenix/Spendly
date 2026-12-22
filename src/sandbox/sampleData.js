// Made-up expenses, only for the sandbox. Never used by the real app.
export const SAMPLE_EXPENSES = [
  { id: "1797500000000", amount: 120, category: "Food", note: "Lunch at canteen", date: "2026-12-17" },
  { id: "1797400000000", amount: 1200, category: "Travel", note: "Metro card top-up for the whole month", date: "2026-12-16" },
  { id: "1797300000000", amount: 299, category: "Recharge & Bills", note: "Mobile recharge", date: "2026-12-15" },
  { id: "1797200000000", amount: 50.5, category: "Study", note: "Photocopies", date: "2026-12-14" },
  { id: "1797100000000", amount: 180, category: "Food", note: "", date: "2026-12-13" },
  { id: "1796400000000", amount: 3900, category: "Rent/Hostel", note: "Hostel fee", date: "2026-12-05" },
];

// Made-up month totals, out of order on purpose. The first six add up to ₹5,700.
export const SAMPLE_TOTALS = [
  { category: "fun", total: 301 },
  { category: "food", total: 1200 },
  { category: "study", total: 350 },
  { category: "rent", total: 3000 },
  { category: "bills", total: 399 },
  { category: "travel", total: 450 },
  { category: "other", total: 250.5 },
];

// Made-up data for the Home screen in the sandbox. "Today" is fixed, so the
// screen looks the same on any day. Both lists are mixed up on purpose, and each
// has one November expense that Home must leave out.
export const SAMPLE_TODAY = "2026-12-17";
export const SAMPLE_BUDGET = 8000;

// December adds up to ₹5,700.
export const HOME_EXPENSES = [
  { id: "1797210000000", amount: 180, category: "Food", note: "", date: "2026-12-14" },
  { id: "1796440000000", amount: 3000, category: "Rent/Hostel", note: "Hostel fee", date: "2026-12-05" },
  { id: "1797500000000", amount: 120, category: "Food", note: "Lunch at canteen", date: "2026-12-17" },
  { id: "1796870000000", amount: 350, category: "Study", note: "Lab record book", date: "2026-12-10" },
  { id: "1795830000000", amount: 640, category: "Fun", note: "Birthday gift", date: "2026-11-28" },
  { id: "1797300000000", amount: 399, category: "Recharge & Bills", note: "Mobile recharge", date: "2026-12-15" },
  { id: "1796700000000", amount: 250, category: "Travel", note: "Auto to station", date: "2026-12-08" },
  { id: "1796880000000", amount: 301, category: "Fun", note: "Movie ticket", date: "2026-12-10" },
  { id: "1797400000000", amount: 200, category: "Travel", note: "Metro card top-up", date: "2026-12-16" },
  { id: "1796270000000", amount: 900, category: "Food", note: "Mess bill", date: "2026-12-03" },
];

// December adds up to ₹8,300, which is ₹300 over the budget.
export const HOME_EXPENSES_OVER = [
  { id: "1797050000000", amount: 450, category: "Study", note: "Textbook", date: "2026-12-12" },
  { id: "1796270000000", amount: 1950, category: "Food", note: "Mess bill", date: "2026-12-03" },
  { id: "1797300000000", amount: 600, category: "Fun", note: "Concert ticket", date: "2026-12-15" },
  { id: "1796440000000", amount: 3000, category: "Rent/Hostel", note: "Hostel fee", date: "2026-12-05" },
  { id: "1797500000000", amount: 650, category: "Food", note: "Dinner with friends", date: "2026-12-17" },
  { id: "1796870000000", amount: 399, category: "Recharge & Bills", note: "Mobile recharge", date: "2026-12-10" },
  { id: "1795830000000", amount: 220, category: "Travel", note: "Cab to college", date: "2026-11-28" },
  { id: "1796700000000", amount: 450, category: "Travel", note: "Bus home", date: "2026-12-08" },
  { id: "1797130000000", amount: 500, category: "Travel", note: "Bus pass", date: "2026-12-13" },
  { id: "1796880000000", amount: 301, category: "Fun", note: "Movie ticket", date: "2026-12-10" },
];
