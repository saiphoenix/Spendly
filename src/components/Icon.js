import { Ionicons } from "@react-native-vector-icons/ionicons";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { size as sizes, useTheme } from "../theme/theme";

// One icon from the design.
// icon: an Ionicons name such as "add", or "progress" for a spinner
// size: "sm" or "lg"
// color: a colour from useTheme(). Without it, the normal text colour is used.
// Icons are hidden from screen readers, so always put words next to them.
export default function Icon({ icon, size = "sm", color }) {
  const colors = useTheme();
  const tint = color ?? colors.text;
  const isLarge = size === "lg";
  const side = isLarge ? sizes.iconLg : sizes.iconSm;

  return (
    <View
      style={[styles.box, { width: side, height: side }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {icon === "progress" ? (
        <ActivityIndicator size={isLarge ? "large" : "small"} color={tint} />
      ) : (
        <Ionicons name={icon} size={side} color={tint} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: "center", justifyContent: "center" },
});
