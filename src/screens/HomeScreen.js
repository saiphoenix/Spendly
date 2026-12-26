import { useState } from "react";
import { ScrollView, SectionList, StyleSheet, Text, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import AppButton from "../components/AppButton";
import Banner from "../components/Banner";
import CategoryTotals from "../components/CategoryTotals";
import ExpenseRow from "../components/ExpenseRow";
import StateMessage from "../components/StateMessage";
import SummaryCard from "../components/SummaryCard";
import { size, space, type, useTheme } from "../theme/theme";
import { monthTitle, toDateText } from "../utils/dates";
import {
  categoryKey,
  expensesInMonth,
  groupByDay,
  totalsByCategory,
} from "../utils/expenses";
import { formatMoney, sumAmounts } from "../utils/money";

// This month's spending. The screen only shows what it is given.
// status: "loading", "error" or "ready"
// expenses: every saved expense, in any order. Only this month's are shown.
// budget: the monthly budget in rupees. Leave it out when none is set.
// notice: a short message above the card, such as "Saved in November" (optional)
// today: such as "2026-12-17". It decides which month is shown.
// The app or sandbox around it sets the StatusBar, so there is only ever one.
export default function HomeScreen({
  status,
  expenses = [],
  budget,
  notice,
  today = toDateText(new Date()),
  onAddExpense,
  onChangeBudget,
  onRetry,
}) {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  // Measured, because the button grows when the phone's text is large.
  const [buttonHeight, setButtonHeight] = useState(size.control);

  const isReady = status === "ready";
  const monthExpenses = isReady ? expensesInMonth(expenses, today) : [];
  // Keeps the end of the page clear of the floating button.
  const endSpace = { paddingBottom: insets.bottom + buttonHeight + space.xxl };

  const top = (
    <>
      <Heading>{monthTitle(today)}</Heading>
      {isReady && notice ? <Banner message={notice} /> : null}
      {isReady ? (
        <SummaryCard
          spent={sumAmounts(monthExpenses)}
          budget={budget}
          onChangeBudget={onChangeBudget}
        />
      ) : null}
    </>
  );

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
      edges={["top", "left", "right"]}
    >
      {monthExpenses.length > 0 ? (
        <SectionList
          sections={groupByDay(monthExpenses, today)}
          keyExtractor={(expense) => expense.id}
          renderItem={renderExpense}
          renderSectionHeader={renderDay}
          stickySectionHeadersEnabled={false}
          contentContainerStyle={[styles.content, endSpace]}
          ListHeaderComponent={
            <View style={styles.sections}>
              {top}
              <View style={styles.categories}>
                <Heading>Categories</Heading>
                <CategoryTotals totals={totalsByCategory(monthExpenses)} />
              </View>
              <Heading>My Expenses</Heading>
            </View>
          }
        />
      ) : (
        <ScrollView
          contentContainerStyle={[
            styles.content,
            styles.sections,
            styles.fill,
            endSpace,
          ]}
        >
          {top}
          <View style={styles.message}>
            <StateMessage
              state={isReady ? "empty" : status}
              onRetry={onRetry}
            />
          </View>
        </ScrollView>
      )}
      <View
        style={[styles.floating, { bottom: insets.bottom + space.lg }]}
        pointerEvents="box-none"
        onLayout={(event) => setButtonHeight(event.nativeEvent.layout.height)}
      >
        <AppButton
          label="Add More expense"
          icon="add"
          floating
          state={isReady ? "default" : "disabled"}
          onPress={onAddExpense}
        />
      </View>
    </SafeAreaView>
  );
}

function Heading({ children }) {
  const colors = useTheme();

  return (
    <Text
      style={[type.title, { color: colors.text }]}
      accessibilityRole="header"
    >
      {children}
    </Text>
  );
}

function DayHeading({ day }) {
  const colors = useTheme();

  return (
    <Text
      style={[styles.day, { color: colors.textMuted }]}
      accessibilityRole="header"
    >
      {day}
    </Text>
  );
}

function renderDay({ section }) {
  return <DayHeading day={section.title} />;
}

// The note is the title. Without a note, the category name takes its place.
function renderExpense({ item }) {
  return (
    <ExpenseRow
      title={item.note || item.category}
      details={item.note ? item.category : ""}
      amount={formatMoney(item.amount)}
      category={categoryKey(item.category)}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingTop: space.sm, paddingHorizontal: space.md },
  // The space between the month, notice, card and parts of the page.
  sections: { gap: space.lg },
  categories: { gap: space.smd },
  // Fills at least the whole page, so the message can sit in the middle of what
  // is left. Large text can still grow past it and scroll.
  fill: { flexGrow: 1 },
  message: { flexGrow: 1, justifyContent: "center" },
  // smd is the gap above each day and sm is the day's own top space.
  day: { ...type.label, marginTop: space.smd, paddingTop: space.sm },
  floating: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    paddingHorizontal: space.md,
  },
});
