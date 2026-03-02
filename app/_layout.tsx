import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { MD3LightTheme, PaperProvider } from "react-native-paper";
import "react-native-reanimated";

export const unstable_settings = {
  anchor: "(tabs)",
};

const theme = {
  ...MD3LightTheme,
  roundness: 10,
  colors: {
    ...MD3LightTheme.colors,

    // 🔥 Brand
    primary: "#fa5130",
    onPrimary: "#ffffff",

    // 🧱 Background System
    background: "#ffffff",
    surface: "#ffffff",
    surfaceVariant: "#f6f6f6",
    secondaryContainer: "#ffe0d9",
    onSecondaryContainer: "#fa5130",

    // 🧾 Text
    onSurface: "#1c1c1c",

    // ❌ Error
    error: "#d32f2f",

    // 📐 Elevation (removes default purple tint)
    elevation: {
      ...MD3LightTheme.colors.elevation,
      level0: "transparent",
      level1: "#f7f7f7",
      level2: "#f2f2f2",
      level3: "#ededed",
      level4: "#ebebeb",
      level5: "#e8e8e8",
    },
  },
};
export default function RootLayout() {
  return (
    <PaperProvider theme={theme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="product/[id]"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>
      <StatusBar style="auto" />
    </PaperProvider>
  );
}
