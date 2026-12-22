import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Sandbox from "./src/sandbox/Sandbox";
import HomeScreen from "./src/screens/HomeScreen";

// true opens the sandbox. false opens the real app.
const SHOW_SANDBOX = true;

export default function App() {
  return <SafeAreaProvider>{SHOW_SANDBOX ? <Sandbox /> : <RealApp />}</SafeAreaProvider>;
}

// Nothing is saved yet, so Home opens empty and its buttons do nothing.
// "auto" makes the status bar text dark in light mode and light in dark mode.
function RealApp() {
  return (
    <>
      <StatusBar style="auto" />
      <HomeScreen status="ready" expenses={[]} />
    </>
  );
}
