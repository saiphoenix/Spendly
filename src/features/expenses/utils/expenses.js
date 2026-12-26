import { CATEGORIES } from "../constants/categories";
import { monthKey, shortDate } from "../../../shared/utils/dates";
import { sumAmounts } from "../../../shared/utils/money";

// Only the expenses from the same month as today. Dates are text like "2026-12-17".
export function expensesInMonth(expenses, today) {
  return expenses.filter((expense) => monthKey(expense.date) === monthKey(today));
}

// Puts expenses into days for a SectionList, newest first:
// [{ title: "Today", data: [...] }, { title: "16 Dec", data: [...] }]
export function groupByDay(expenses, today) {
  const days = [];
  // [...expenses] sorts a copy, so the list we were given stays as it was.
  for (const expense of [...expenses].sort(newestFirst)) {
    const title = shortDate(expense.date, today);
    const lastDay = days[days.length - 1];
    if (lastDay?.title === title) {
      lastDay.data.push(expense);
    } else {
      days.push({ title, data: [expense] });
    }
  }
  return days;
}

// The total for each category that has expenses, ready for CategoryTotals:
// [{ category: "food", total: 1200 }]
export function totalsByCategory(expenses) {
  return CATEGORIES.map(({ key }) => ({
    category: key,
    total: sumAmounts(expenses.filter((expense) => categoryKey(expense.category) === key)),
  })).filter(({ total }) => total > 0);
}

// "Food" -> "food". A name we don't know becomes "other".
export function categoryKey(name) {
  return CATEGORIES.find((item) => item.name === name)?.key ?? "other";
}

// The later date goes first. On the same day, the bigger id was added later.
function newestFirst(a, b) {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  // Ids are numbers saved as text. As text, "9" is bigger than "10",
  // so the longer id wins first. Same length compares correctly as text.
  if (a.id.length !== b.id.length) return b.id.length - a.id.length;
  if (a.id === b.id) return 0;
  return a.id < b.id ? 1 : -1;
}
