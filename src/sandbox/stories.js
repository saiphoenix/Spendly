import AppButton from "../shared/components/AppButton";
import Banner from "../shared/components/Banner";
import CategoryTotals from "../features/expenses/components/CategoryTotals";
import ExpenseRow from "../features/expenses/components/ExpenseRow";
import Icon from "../shared/components/Icon";
import StateMessage from "../shared/components/StateMessage";
import SummaryCard from "../features/home/components/SummaryCard";
import { CATEGORIES } from "../features/expenses/constants/categories";
import HomeScreen from "../features/home/screens/HomeScreen";
import { shortDate, toDateText } from "../shared/utils/dates";
import { formatMoney } from "../shared/utils/money";
import {
  HOME_EXPENSES,
  HOME_EXPENSES_OVER,
  SAMPLE_BUDGET,
  SAMPLE_EXPENSES,
  SAMPLE_TODAY,
  SAMPLE_TOTALS,
} from "./sampleData";

const ICON_NAMES = [
  "restaurant-outline",
  "bus-outline",
  "bed-outline",
  "phone-portrait-outline",
  "book-outline",
  "game-controller-outline",
  "ellipsis-horizontal",
  "add",
  "checkmark",
  "close",
  "refresh",
  "calendar-outline",
  "wallet-outline",
  "cash-outline",
  "create-outline",
  "receipt-outline",
  "alert-circle-outline",
  "information-circle-outline",
  "warning-outline",
  "progress",
];

const LARGE_ICON_NAMES = ["receipt-outline", "alert-circle-outline", "progress"];

const [LUNCH, LONG_NOTE, RECHARGE, , NO_NOTE] = SAMPLE_EXPENSES;

// Every component and all its states. Each state has:
// name: the words shown with it
// render: draws it. It receives the current colours.
// onCard: true puts it on the purple card background (optional)
// A component with inline: true shows each name beside the piece, not above it.
export const STORIES = [
  {
    name: "Icon",
    inline: true,
    states: [
      ...ICON_NAMES.map((icon) => ({
        name: `Small · ${icon}`,
        render: () => <Icon icon={icon} />,
      })),
      ...LARGE_ICON_NAMES.map((icon) => ({
        name: `Large · ${icon}`,
        render: (colors) => <Icon icon={icon} size="lg" color={colors.textMuted} />,
      })),
    ],
  },
  {
    name: "AppButton",
    states: [
      ...buttonStates("Primary", { label: "Add expense", icon: "add" }),
      ...buttonStates("Secondary", { label: "Cancel", icon: "close", variant: "secondary" }),
      ...buttonStates("On card", { label: "Change budget", variant: "card" }, true),
      ...buttonStates("Floating", { label: "Add expense", icon: "add", floating: true }),
    ],
  },
  {
    name: "ExpenseRow",
    states: [
      rowState("With a note · today", { ...LUNCH, date: toDateText(new Date()) }, true),
      rowState("With a note · earlier day", RECHARGE, true),
      rowState("Without a note", NO_NOTE),
      rowState("Long note · cut to one line", LONG_NOTE, true),
      rowState("Largest amount · with a long note", { ...LONG_NOTE, amount: 1000000 }, true),
      rowState("On Home · category only, the day is a heading above", LUNCH),
      ...CATEGORIES.map(({ name }) =>
        rowState(`Category · ${name}`, { ...NO_NOTE, category: name })
      ),
    ],
  },
  {
    name: "CategoryTotals",
    states: [
      {
        name: "Six categories · given out of order, shown highest first",
        render: () => <CategoryTotals totals={SAMPLE_TOTALS.slice(0, 6)} />,
      },
      {
        name: "One category",
        render: () => <CategoryTotals totals={SAMPLE_TOTALS.slice(0, 1)} />,
      },
      {
        name: "All seven categories",
        render: () => <CategoryTotals totals={SAMPLE_TOTALS} />,
      },
    ],
  },
  {
    name: "Banner",
    states: [
      { name: "Info", render: () => <Banner message="Saved in November" /> },
      { name: "Success", render: () => <Banner tone="success" message="Budget saved" /> },
      { name: "Warning", render: () => <Banner tone="warning" message="₹500 left this month" /> },
      {
        name: "Error",
        render: () => <Banner tone="error" message="Couldn't save. Please try again." />,
      },
    ],
  },
  {
    name: "StateMessage",
    states: [
      { name: "Loading", render: () => <StateMessage state="loading" /> },
      { name: "Empty", render: () => <StateMessage state="empty" /> },
      { name: "Error", render: () => <StateMessage state="error" /> },
    ],
  },
  {
    name: "SummaryCard",
    states: [
      {
        name: "On track · 71% of budget spent",
        render: () => <SummaryCard month="December 2026" spent={5700} budget={8000} />,
      },
      {
        name: "Over budget · icon, words and full bar",
        render: () => <SummaryCard month="December 2026" spent={8300} budget={8000} />,
      },
      {
        name: "No budget yet",
        render: () => <SummaryCard month="December 2026" spent={0} />,
      },
      {
        name: "Expenses but no budget",
        render: () => <SummaryCard spent={5700} />,
      },
      {
        name: "Budget but no expenses",
        render: () => <SummaryCard spent={0} budget={8000} />,
      },
      {
        name: "On Home · the month is the screen title instead",
        render: () => <SummaryCard spent={5700} budget={8000} />,
      },
    ],
  },
];

// Every screen and all its states. Each state has a name and a render, like above.
// The sandbox opens them one at a time, because a screen needs the whole phone.
export const SCREENS = [
  {
    name: "Home",
    states: [
      homeState("Ready", { expenses: HOME_EXPENSES, budget: SAMPLE_BUDGET }),
      homeState("Over budget", { expenses: HOME_EXPENSES_OVER, budget: SAMPLE_BUDGET }),
      homeState("Saved in an earlier month", {
        expenses: HOME_EXPENSES,
        budget: SAMPLE_BUDGET,
        notice: "Saved in November",
      }),
      homeState("Empty without budget", {}),
      homeState("Loading", { status: "loading" }),
      homeState("Loading failed", { status: "error" }),
      homeState("Expenses but no budget", { expenses: HOME_EXPENSES }),
      homeState("Budget but no expenses", { budget: SAMPLE_BUDGET }),
    ],
  },
];

// Home on a fixed day. Its buttons do nothing in the sandbox.
function homeState(name, props) {
  return { name, render: () => <HomeScreen status="ready" today={SAMPLE_TODAY} {...props} /> };
}

// One made-up expense as a row. With showDate, the second line starts with the day.
function rowState(name, { amount, category, note, date }, showDate = false) {
  const details = showDate ? `${shortDate(date)}, ${category}` : category;
  return {
    name,
    render: () => (
      <ExpenseRow
        title={note || category}
        details={note ? details : ""}
        amount={formatMoney(amount)}
        category={CATEGORIES.find((item) => item.name === category).key}
      />
    ),
  };
}

// The same button in its four states.
function buttonStates(title, props, onCard = false) {
  return ["default", "pressed", "disabled", "loading"].map((state) => ({
    name: `${title} · ${state}`,
    onCard,
    render: () => (
      <AppButton {...props} state={state} label={state === "loading" ? "Saving..." : props.label} />
    ),
  }));
}
