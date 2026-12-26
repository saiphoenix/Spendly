import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { BackHandler, ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AppButton from "../shared/components/AppButton";
import { radius, size, space, ThemeOverride, type, useTheme } from "../shared/theme/theme";
import { SCREENS, STORIES } from "./stories";

// Shows every screen and component in every state. It starts in the phone's mode.
export default function Sandbox() {
  const phoneMode = useColorScheme();
  const [chosenMode, setChosenMode] = useState(null);
  // The screen state that is open, or null for the list.
  const [openScreen, setOpenScreen] = useState(null);
  const isDark = (chosenMode ?? phoneMode) === "dark";
  const otherMode = isDark ? "light" : "dark";
  const switchMode = () => setChosenMode(otherMode);

  return (
    <ThemeOverride.Provider value={chosenMode}>
      <StatusBar style={isDark ? "light" : "dark"} />
      {openScreen ? (
        <ScreenPage
          screen={openScreen}
          otherMode={otherMode}
          onSwitchMode={switchMode}
          onBack={() => setOpenScreen(null)}
        />
      ) : (
        <SandboxPage
          otherMode={otherMode}
          onSwitchMode={switchMode}
          onOpenScreen={setOpenScreen}
        />
      )}
    </ThemeOverride.Provider>
  );
}

// One screen under a thin bar.
function ScreenPage({ screen, otherMode, onSwitchMode, onBack }) {
  const colors = useTheme();

  // Android's back button goes back to the list instead of closing the app.
  useEffect(() => {
    const listener = BackHandler.addEventListener("hardwareBackPress", () => {
      onBack();
      return true;
    });
    return () => listener.remove();
  }, [onBack]);

  return (
    <View style={[styles.page, { backgroundColor: colors.background }]}>
      <SafeAreaView edges={["top", "left", "right"]}>
        <View style={[styles.bar, { borderBottomColor: colors.divider }]}>
          <View style={styles.barButton}>
            <AppButton label="Back" variant="secondary" onPress={onBack} />
          </View>
          <View style={styles.barButton}>
            <AppButton
              label={`Switch to ${otherMode}`}
              variant="secondary"
              onPress={onSwitchMode}
            />
          </View>
        </View>
      </SafeAreaView>
      {/* Its own provider measures from below the bar, so the screen does not
          add the notch space a second time. */}
      <SafeAreaProvider>{screen.render()}</SafeAreaProvider>
    </View>
  );
}

function SandboxPage({ otherMode, onSwitchMode, onOpenScreen }) {
  const colors = useTheme();

  return (
    <SafeAreaView style={[styles.page, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.divider }]}>
        <Text style={[type.title, { color: colors.text }]} accessibilityRole="header">
          Sandbox
        </Text>
        <AppButton label={`Switch to ${otherMode}`} variant="secondary" onPress={onSwitchMode} />
      </View>
      <ScrollView contentContainerStyle={styles.list}>
        <View style={styles.story}>
          <Text style={[type.title, { color: colors.text }]} accessibilityRole="header">
            Screens
          </Text>
          {SCREENS.map((screen) => (
            <View key={screen.name} style={styles.state}>
              <Text style={[styles.stateName, { color: colors.textMuted }]}>{screen.name}</Text>
              {screen.states.map((state) => (
                <AppButton
                  key={state.name}
                  label={state.name}
                  variant="secondary"
                  onPress={() => onOpenScreen(state)}
                />
              ))}
            </View>
          ))}
        </View>
        {STORIES.map((story) => (
          <View key={story.name} style={styles.story}>
            <Text style={[type.title, { color: colors.text }]} accessibilityRole="header">
              {story.name}
            </Text>
            {story.states.map((state) => (
              <View key={state.name} style={story.inline ? styles.inlineState : styles.state}>
                {story.inline ? state.render(colors) : null}
                <Text style={[styles.stateName, { color: colors.textMuted }]}>{state.name}</Text>
                {story.inline ? null : (
                  <View style={state.onCard && [styles.card, { backgroundColor: colors.card }]}>
                    {state.render(colors)}
                  </View>
                )}
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  header: { gap: space.sm, padding: space.md, borderBottomWidth: size.border },
  bar: {
    flexDirection: "row",
    gap: space.sm,
    paddingVertical: space.sm,
    paddingHorizontal: space.md,
    borderBottomWidth: size.border,
  },
  barButton: { flex: 1 },
  list: { gap: space.xxl, padding: space.md, paddingBottom: space.xxl },
  story: { gap: space.md },
  state: { gap: space.sm },
  inlineState: { flexDirection: "row", alignItems: "center", gap: space.smd },
  stateName: { ...type.caption, flexShrink: 1 },
  card: { padding: space.md, borderRadius: radius.lg },
});
