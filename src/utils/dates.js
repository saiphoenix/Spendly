const MONTHS = [
  "January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December",
];

// Uses the phone's local date, saved as "2026-12-17"
export function toDateText(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function monthKey(dateText) {
  return dateText.slice(0, 7);
}

export function monthName(dateText) {
  return MONTHS[Number(dateText.slice(5, 7)) - 1];
}

export function monthTitle(dateText) {
  return `${monthName(dateText)} ${dateText.slice(0, 4)}`;
}

// today is only passed in when a screen shows a chosen day, such as in the sandbox.
export function shortDate(dateText, today = toDateText(new Date())) {
  if (dateText === today) return "Today";
  return `${Number(dateText.slice(8, 10))} ${monthName(dateText).slice(0, 3)}`;
}