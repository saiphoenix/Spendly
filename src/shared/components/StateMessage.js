import { useEffect } from "react";
import { AccessibilityInfo, Platform, StyleSheet, Text, View } from "react-native";
import { space, type, useTheme } from "../theme/theme";
import AppButton from "./AppButton";
import Icon from "./Icon";

// The message Home shows when there is no expense list to show.
// state: "loading", "empty" or "error". It picks the icon and the words.
// onRetry: called when "Try again" is tapped (only for "error")
export default function StateMessage({ state, onRetry }) {
  const colors = useTheme();
  const { icon, iconColor, title, message } = getLook(colors, state);

  // Android reads the new words aloud because of accessibilityLiveRegion below.
  // iPhone does not have that, so we ask it to read the error.
  useEffect(() => {
    if (Platform.OS === "ios" && state === "error") {
      AccessibilityInfo.announceForAccessibility(title);
    }
  }, [state, title]);

  return (
    // polite: on Android, a screen reader reads the new words when they change.
    <View style={styles.box} accessibilityLiveRegion="polite">
      <Icon icon={icon} size="lg" color={iconColor} />
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      {message ? (
        <Text style={[styles.message, { color: colors.textMuted }]}>{message}</Text>
      ) : null}
      {state === "error" ? (
        <AppButton label="Try again" icon="refresh" variant="secondary" onPress={onRetry} />
      ) : null}
    </View>
  );
}

// Picks the icon and the words for one state.
function getLook(colors, state) {
  if (state === "loading") {
    return { icon: "progress", iconColor: colors.primary, title: "Loading your expenses..." };
  }
  if (state === "error") {
    return {
      icon: "alert-circle-outline",
      iconColor: colors.danger,
      title: "Couldn't load your expenses",
    };
  }
  return {
    icon: "receipt-outline",
    iconColor: colors.textMuted,
    title: "No expenses this month.",
    message: "Tap Add expense to start.",
  };
}

const styles = StyleSheet.create({
  box: { alignItems: "center", gap: space.md, padding: space.lg },
  title: { ...type.title, textAlign: "center" },
  message: { ...type.body, textAlign: "center" },
});
