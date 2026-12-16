import { Stack } from "expo-router";

import { Colors, FontSizes } from "@/constants/theme";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.cream },
        headerTintColor: Colors.brown,
        headerTitleStyle: { fontSize: FontSizes.title, fontWeight: "bold" },
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="book" options={{ title: "Book a table" }} />
    </Stack>
  );
}
