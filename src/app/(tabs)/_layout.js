import { Tabs } from "expo-router";

import { Colors, FontSizes } from "@/constants/theme";

// Three tabs with text labels only: Home, Menu, Bookings.
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: Colors.cream },
        headerTintColor: Colors.brown,
        headerTitleStyle: { fontSize: FontSizes.title, fontWeight: "bold" },
        tabBarActiveTintColor: Colors.terracotta,
        tabBarInactiveTintColor: Colors.brown,
        tabBarStyle: { backgroundColor: Colors.cream, height: 64 },
        tabBarLabelStyle: { fontSize: FontSizes.tab, fontWeight: "bold" },
        tabBarIconStyle: { display: "none" },
        tabBarItemStyle: { justifyContent: "center" },
      }}>
      <Tabs.Screen name="index" options={{ title: "Home", headerTitle: "Silk Road Kitchen" }} />
      <Tabs.Screen name="menu" options={{ title: "Menu" }} />
      <Tabs.Screen name="bookings" options={{ title: "Bookings", headerTitle: "My bookings" }} />
    </Tabs>
  );
}
