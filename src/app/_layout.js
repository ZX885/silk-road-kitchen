import { Stack } from "expo-router";

import { Colors, FontSizes } from "@/constants/theme";
import { BookingDraftProvider } from "@/context/booking-draft-context";

export default function RootLayout() {
  return (
    <BookingDraftProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.cream },
          headerTintColor: Colors.brown,
          headerTitleStyle: { fontSize: FontSizes.title, fontWeight: "bold" },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="book" options={{ title: "Book a table" }} />
        <Stack.Screen name="preorder" options={{ title: "Pre-order" }} />
        <Stack.Screen name="confirmed" options={{ title: "Booking confirmed" }} />
        <Stack.Screen name="dish/[id]" options={{ title: "Dish" }} />
      </Stack>
    </BookingDraftProvider>
  );
}
