import { StyleSheet, Text, View } from "react-native";
import { CATEGORIES } from "../constants/categories";
import { radius, size, space, type, useTheme } from "../../../shared/theme/theme";
import Icon from "../../../shared/components/Icon";

// One expense in a list. It only shows the expense, so it cannot be tapped.
// title: the note, or the category name when there is no note. Cut to one line.
// details: the smaller second line, such as "Food". Leave it out when there is no note.
// amount: ready-made text from formatMoney, such as "₹120"
// category: a key from constants/categories.js, such as "food".
//   An unknown key looks like "other".
export default function ExpenseRow({ title, details, amount, category }) {
  const colors = useTheme();
  const { key, icon } =
    CATEGORIES.find((item) => item.key === category) ??
    CATEGORIES.find((item) => item.key === "other");
  const tint = colors.category[key];

  return (
    // accessible + one label: a screen reader reads the whole row in one go.
    <View
      style={[styles.row, { borderBottomColor: colors.divider }]}
      accessible
      accessibilityLabel={[title, details, amount].filter(Boolean).join(", ")}
    >
      <View style={[styles.circle, { backgroundColor: tint.surface }]}>
        <Icon icon={icon} color={tint.text} />
      </View>
      <View style={styles.words}>
        <Text style={[type.body, { color: colors.text }]} numberOfLines={1}>
          {title}
        </Text>
        {details ? (
          <Text style={[type.caption, { color: colors.textMuted }]}>{details}</Text>
        ) : null}
      </View>
      <Text style={[styles.amount, { color: colors.text }]}>{amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.smd,
    paddingVertical: space.smd,
    borderBottomWidth: size.border,
  },
  circle: {
    alignItems: "center",
    justifyContent: "center",
    width: size.iconLg,
    height: size.iconLg,
    borderRadius: radius.full,
  },
  words: { flex: 1 },
  amount: { ...type.bodyStrong, ...type.digits, textAlign: "right" },
});
