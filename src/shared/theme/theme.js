import { createContext, useContext } from "react";
import { useColorScheme } from "react-native";

// Colours. Every name has a light and a dark value.
const light = {
  background: "#F7F6FB",
  surface: "#EFEDF6",
  raised: "#FFFFFF",
  text: "#1C1830",
  textMuted: "#55516A",
  border: "#77738A",
  divider: "#E3E0EC",
  primary: "#6D28D9",
  primaryPressed: "#5B21B6",
  onPrimary: "#FFFFFF",
  primarySurface: "#EDE7FC",
  onPrimarySurface: "#5B21B6",
  card: "#6D28D9",
  onCard: "#FFFFFF",
  cardTrack: "#8B5CF6",
  disabled: "#E7E5EE",
  onDisabled: "#5D5970",
  success: "#047857",
  successSurface: "#D1FAE5",
  warning: "#92400E",
  warningSurface: "#FEF3C7",
  danger: "#B91C1C",
  dangerSurface: "#FEE2E2",
  shadow: "#1C1830",
  scrim: "rgba(28, 24, 48, 0.48)",
  shadowSm: "0px 1px 3px rgba(28, 24, 48, 0.10)",
  shadowMd: "0px 8px 24px rgba(28, 24, 48, 0.14)",
  category: {
    food: { surface: "#FFEDD5", text: "#9A3412" },
    travel: { surface: "#E0F2FE", text: "#075985" },
    rent: { surface: "#E0E7FF", text: "#3730A3" },
    bills: { surface: "#FEF9C3", text: "#854D0E" },
    study: { surface: "#CCFBF1", text: "#115E59" },
    fun: { surface: "#FCE7F3", text: "#9D174D" },
    other: { surface: "#F1F5F9", text: "#334155" },
  },
};

const dark = {
  background: "#14111F",
  surface: "#221D33",
  raised: "#1C1829",
  text: "#F6F5FA",
  textMuted: "#C9C5D8",
  border: "#8E89A3",
  divider: "#332E47",
  primary: "#C4B5FD",
  primaryPressed: "#A78BFA",
  onPrimary: "#1E1238",
  primarySurface: "#2E2253",
  onPrimarySurface: "#DDD6FE",
  card: "#4C1D95",
  onCard: "#FFFFFF",
  cardTrack: "#6D28D9",
  disabled: "#2A2540",
  onDisabled: "#ADA8BF",
  success: "#6EE7B7",
  successSurface: "#063D2E",
  warning: "#FCD34D",
  warningSurface: "#4A2A06",
  danger: "#FCA5A5",
  dangerSurface: "#5C1616",
  shadow: "#000000",
  scrim: "rgba(0, 0, 0, 0.60)",
  shadowSm: "0px 1px 3px rgba(0, 0, 0, 0.40)",
  shadowMd: "0px 8px 24px rgba(0, 0, 0, 0.50)",
  category: {
    food: { surface: "#3D1A08", text: "#FDBA74" },
    travel: { surface: "#0A2A40", text: "#7DD3FC" },
    rent: { surface: "#1E1B4B", text: "#A5B4FC" },
    bills: { surface: "#3A2A06", text: "#FDE047" },
    study: { surface: "#06302C", text: "#5EEAD4" },
    fun: { surface: "#45081F", text: "#F9A8D4" },
    other: { surface: "#1E2533", text: "#CBD5E1" },
  },
};

// No fontFamily is set, so each phone uses its own standard font:
// San Francisco on iPhone and Roboto on most Android phones.
// "tabular-nums" makes every digit the same width, so amounts line up.
export const type = {
  display: {
    fontSize: 36,
    lineHeight: 44,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },
  title: { fontSize: 20, lineHeight: 28, fontWeight: "600" },
  body: { fontSize: 16, lineHeight: 24, fontWeight: "400" },
  bodyStrong: { fontSize: 16, lineHeight: 24, fontWeight: "600" },
  label: { fontSize: 14, lineHeight: 20, fontWeight: "600" },
  caption: { fontSize: 14, lineHeight: 20, fontWeight: "400" },
  digits: { fontVariant: ["tabular-nums"] },
};

export const space = { xs: 4, sm: 8, smd: 12, md: 16, lg: 24, xl: 32, xxl: 48 };

export const radius = { sm: 8, md: 12, lg: 16, xl: 24, full: 999 };

// Fixed sizes: icons, the smallest tap area, button and field height,
// border width and the budget bar height.
export const size = {
  iconSm: 20,
  iconLg: 40,
  touchMin: 44,
  control: 52,
  border: 1,
  progress: 8,
};

// Forces one mode for everything inside it, such as in the sandbox:
// <ThemeOverride.Provider value="dark">...</ThemeOverride.Provider>
// The value is "light" or "dark". When it is null, the phone's setting is used.
export const ThemeOverride = createContext(null);

// Gives the right colours for the phone's light or dark setting.
// Use a shadow like this: { boxShadow: colors.shadowSm }
export function useTheme() {
  const override = useContext(ThemeOverride);
  const phoneMode = useColorScheme();
  return (override ?? phoneMode) === "dark" ? dark : light;
}
