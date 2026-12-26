import { StyleSheet, Text, View } from "react-native";
import { CATEGORIES } from "../constants/categories";
import { radius, size, space, type, useTheme } from "../../../shared/theme/theme";
import { formatMoney } from "../../../shared/utils/money";
import Icon from "../../../shared/components/Icon";

// How much went to each category this month, highest first.
// totals: a list such as [{ category: "food", total: 1200 }], in any order.
//   category is a key from constants/categories.js. An unknown key looks like "other".
//   total is a number in rupees.
export default function CategoryTotals({ totals }) {
  const colors = useTheme();
  // "|| 1" avoids dividing by zero when every total is 0.
  const sum = totals.reduce((all, item) => all + item.total, 0) || 1;
  // [...totals] sorts a copy, so the list we were given stays as it was.
  const sorted = [...totals].sort((a, b) => b.total - a.total);

  return (
    <View style={[styles.box, { backgroundColor: colors.raised, boxShadow: colors.shadowSm }]}>
      {sorted.map(({ category, total }) => (
        <CategoryBar
          key={category}
          category={category}
          amount={formatMoney(total)}
          share={`${Math.round((total / sum) * 100)}%`}
        />
      ))}
    </View>
  );
}

// One category: icon, name, amount, and a bar for its share of the month.
function CategoryBar({ category, amount, share }) {
  const colors = useTheme();
  const { key, name, icon } =
    CATEGORIES.find((item) => item.key === category) ??
    CATEGORIES.find((item) => item.key === "other");
  const tint = colors.category[key];

  return (
    // accessible + one label: a screen reader reads the whole row in one go.
    <View
      style={styles.row}
      accessible
      accessibilityLabel={`${name}, ${amount}, ${share} of this month`}
    >
      <View style={[styles.circle, { backgroundColor: tint.surface }]}>
        <Icon icon={icon} color={tint.text} />
      </View>
      <View style={styles.details}>
        <View style={styles.words}>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {name}
          </Text>
          <Text style={[styles.amount, { color: colors.text }]}>{amount}</Text>
        </View>
        <View style={[styles.track, { backgroundColor: colors.surface }]}>
          <View style={[styles.fill, { width: share, backgroundColor: tint.text }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: space.smd, padding: space.md, borderRadius: radius.lg },
  row: { flexDirection: "row", alignItems: "center", gap: space.smd },
  circle: {
    alignItems: "center",
    justifyContent: "center",
    width: size.iconLg,
    height: size.iconLg,
    borderRadius: radius.full,
  },
  details: { flex: 1, gap: space.xs },
  words: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: space.sm,
  },
  name: { ...type.body, flexShrink: 1 },
  amount: { ...type.bodyStrong, ...type.digits },
  track: { height: size.progress, borderRadius: radius.full, overflow: "hidden" },
  fill: { height: "100%", borderRadius: radius.full },
});
