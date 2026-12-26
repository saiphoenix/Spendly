import { StyleSheet, Text, View } from "react-native";
import { radius, size, space, type, useTheme } from "../../../shared/theme/theme";
import { formatMoney } from "../../../shared/utils/money";
import AppButton from "../../../shared/components/AppButton";
import Icon from "../../../shared/components/Icon";

// The purple card with this month's total and the budget.
// spent: the month's total, a number in rupees
// budget: the monthly budget, a number in rupees. Leave it out when none is set.
// month: such as "December 2026" (optional). Home shows it as the screen title instead.
// onChangeBudget: called when the budget button is tapped
export default function SummaryCard({ spent, budget, month, onChangeBudget }) {
  const colors = useTheme();
  const hasBudget = budget > 0;
  const isOver = hasBudget && spent > budget;
  const onCard = { color: colors.onCard };

  return (
    <View style={[styles.box, { backgroundColor: colors.card, boxShadow: colors.shadowSm }]}>
      {month ? (
        <View style={styles.month}>
          <Icon icon="wallet-outline" color={colors.onCard} />
          <Text style={[styles.monthName, onCard]}>{month}</Text>
        </View>
      ) : null}
      <Text style={[type.display, onCard]}>{formatMoney(spent)} spent</Text>
      {hasBudget ? <BudgetBar percent={isOver ? 100 : getPercent(spent, budget)} /> : null}
      <View style={styles.bottom}>
        {hasBudget && !isOver ? (
          <Text style={[styles.left, onCard]}>{formatMoney(budget - spent)} left</Text>
        ) : null}
        {isOver ? (
          <View style={[styles.over, { backgroundColor: colors.dangerSurface }]}>
            <Icon icon="warning-outline" color={colors.danger} />
            <Text style={[styles.overWords, { color: colors.danger }]}>
              {formatMoney(spent - budget)} over budget
            </Text>
          </View>
        ) : null}
        <AppButton
          label={hasBudget ? "Change budget" : "Set monthly budget"}
          variant="card"
          onPress={onChangeBudget}
        />
      </View>
    </View>
  );
}

// Rounds down, so the bar is full only when the whole budget is used.
// Counts in whole paise and multiplies before dividing. Otherwise a tiny decimal
// error, such as 0.29 * 100 = 28.999..., would round down to 28.
function getPercent(spent, budget) {
  const spentPaise = Math.round(spent * 100);
  const budgetPaise = Math.round(budget * 100);
  return Math.floor((spentPaise * 100) / budgetPaise);
}

// How much of the budget is spent. percent: a whole number from 0 to 100.
function BudgetBar({ percent }) {
  const colors = useTheme();

  return (
    <View
      style={[styles.track, { backgroundColor: colors.cardTrack }]}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Budget spent"
      accessibilityValue={{ min: 0, max: 100, now: percent }}
    >
      <View style={[styles.fill, { width: `${percent}%`, backgroundColor: colors.onCard }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: space.smd, padding: space.md, borderRadius: radius.lg },
  month: { flexDirection: "row", alignItems: "center", gap: space.sm },
  monthName: { ...type.body, flexShrink: 1 },
  track: { height: size.progress, borderRadius: radius.full, overflow: "hidden" },
  fill: { height: "100%", borderRadius: radius.full },
  // wrap: the button moves to the next line when both don't fit beside each other.
  bottom: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
  },
  left: { ...type.title, ...type.digits, flexShrink: 1 },
  over: {
    flexDirection: "row",
    flexShrink: 1,
    alignItems: "center",
    gap: space.xs,
    paddingVertical: space.xs,
    paddingHorizontal: space.smd,
    borderRadius: radius.full,
  },
  overWords: { ...type.bodyStrong, ...type.digits, flexShrink: 1 },
});
