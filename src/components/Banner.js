import { useEffect } from "react";
import { AccessibilityInfo, Platform, StyleSheet, Text, View } from "react-native";
import { radius, space, type, useTheme } from "../theme/theme";
import Icon from "./Icon";

// A short message in a coloured strip, such as "Saved in November".
// message: the words to show
// tone: "info", "success", "warning" or "error". It picks the icon and colours.
export default function Banner({ message, tone = "info" }) {
  const colors = useTheme();
  const isError = tone === "error";
  const { icon, background, iconColor } = getLook(colors, tone);

  // Android reads the message aloud because of accessibilityLiveRegion below.
  // iPhone does not have that, so we ask it to read the message.
  useEffect(() => {
    if (Platform.OS === "ios") AccessibilityInfo.announceForAccessibility(message);
  }, [message]);

  return (
    <View
      style={[styles.banner, { backgroundColor: background }]}
      accessible
      accessibilityLabel={message}
      accessibilityRole={isError ? "alert" : undefined}
      accessibilityLiveRegion={isError ? "assertive" : "polite"}
    >
      <Icon icon={icon} color={iconColor} />
      <Text style={[styles.message, { color: colors.text }]}>{message}</Text>
    </View>
  );
}

// Picks the icon and colours for one tone. An unknown tone looks like "info".
function getLook(colors, tone) {
  if (tone === "success") {
    return {
      icon: "checkmark",
      background: colors.successSurface,
      iconColor: colors.success,
    };
  }
  if (tone === "warning") {
    return {
      icon: "warning-outline",
      background: colors.warningSurface,
      iconColor: colors.warning,
    };
  }
  if (tone === "error") {
    return {
      icon: "alert-circle-outline",
      background: colors.dangerSurface,
      iconColor: colors.danger,
    };
  }
  return {
    icon: "information-circle-outline",
    background: colors.surface,
    iconColor: colors.text,
  };
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    paddingVertical: space.smd,
    paddingHorizontal: space.md,
    borderRadius: radius.md,
  },
  message: { ...type.body, flex: 1 },
});
