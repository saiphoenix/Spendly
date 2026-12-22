import { Pressable, StyleSheet, Text, View } from "react-native";
import { radius, size, space, type, useTheme } from "../theme/theme";
import Icon from "./Icon";

// The button for the whole app.
// label: the words on the button
// icon: an icon name (optional). While loading, a spinner takes its place.
// variant: "primary", "secondary", or "card" (for use on the purple card)
// floating: true gives a round-ended button with a bigger shadow
// state: "default", "disabled" or "loading". "pressed" only forces the pressed
//   look for the sandbox. A real press is noticed by the button itself.
export default function AppButton({
  label,
  onPress,
  icon,
  variant = "primary",
  floating = false,
  state = "default",
}) {
  const colors = useTheme();
  const isLoading = state === "loading";
  const isOff = state === "disabled" || isLoading;
  const isCard = variant === "card";
  const hugsLabel = isCard || floating;
  const shownIcon = isLoading ? "progress" : icon;
  // Pressing never changes the text colour, so it is read once here.
  const { content } = getLook(colors, variant, floating, state);

  return (
    <View style={[styles.root, !hugsLabel && styles.fullWidth]} pointerEvents="box-none">
      <Pressable
        onPress={onPress}
        disabled={isOff}
        accessibilityRole="button"
        accessibilityState={{ disabled: isOff, busy: isLoading }}
        style={({ pressed }) => {
          const look = getLook(colors, variant, floating, pressed ? "pressed" : state);
          return [
            styles.button,
            isCard && styles.card,
            floating && styles.floating,
            hugsLabel ? styles.roundEnds : styles.fullWidth,
            {
              backgroundColor: look.background,
              borderColor: look.border,
              boxShadow: look.shadow,
            },
          ];
        }}
      >
        {shownIcon ? <Icon icon={shownIcon} color={content} /> : null}
        <Text style={[styles.label, { color: content }]}>{label}</Text>
      </Pressable>
    </View>
  );
}

// Picks the colours and shadow for one variant in one state.
function getLook(colors, variant, floating, state) {
  const isPressed = state === "pressed";

  if (variant === "card") {
    return {
      background: isPressed ? colors.cardTrack : "transparent",
      border: colors.onCard,
      content: colors.onCard,
      shadow: floating && state !== "disabled" ? colors.shadowMd : undefined,
    };
  }

  if (state === "disabled") {
    return {
      background: colors.disabled,
      border: colors.disabled,
      content: colors.onDisabled,
      shadow: undefined,
    };
  }

  if (variant === "secondary") {
    return {
      background: isPressed ? colors.surface : "transparent",
      border: colors.border,
      content: colors.text,
      shadow: floating ? colors.shadowMd : undefined,
    };
  }

  const background = isPressed ? colors.primaryPressed : colors.primary;
  const smallShadow = isPressed ? undefined : colors.shadowSm;
  return {
    background,
    border: background,
    content: colors.onPrimary,
    shadow: floating ? colors.shadowMd : smallShadow,
  };
}

const styles = StyleSheet.create({
  root: { flexDirection: "row" },
  fullWidth: { width: "100%" },
  // minHeight, not height, so the button grows when the phone's text is large.
  button: {
    flexDirection: "row",
    flexShrink: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: space.sm,
    minHeight: size.control,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderWidth: size.border,
    borderRadius: radius.md,
  },
  card: { minHeight: size.touchMin },
  floating: { paddingHorizontal: space.lg },
  roundEnds: { borderRadius: radius.full },
  label: { ...type.bodyStrong, flexShrink: 1, textAlign: "center" },
});
