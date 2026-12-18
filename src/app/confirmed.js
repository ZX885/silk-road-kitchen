import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import BigButton from "@/components/big-button";
import { Colors, FontSizes } from "@/constants/theme";
import { getBooking } from "@/services/bookingService";
import { formatSlot } from "@/utils/date-time";
import { formatPrice } from "@/utils/format-price";
import { formatDishes, preOrderTotal } from "@/utils/pre-order";

export default function Confirmed() {
  const router = useRouter();
  const { number, late } = useLocalSearchParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBooking(number).then((found) => {
      setBooking(found);
      setLoading(false);
    });
  }, [number]);

  if (loading) {
    return <View style={styles.screen} />;
  }

  if (!booking) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>Booking not found</Text>
        <BigButton label="Home" onPress={() => router.navigate("/")} />
      </View>
    );
  }

  const items = booking.preOrder ? booking.preOrder.items : [];
  const dishesLine =
    items.length > 0
      ? formatDishes(items) + " · " + formatPrice(preOrderTotal(items))
      : "No dishes ordered";

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.circle}>
        <Text style={styles.check}>✓</Text>
      </View>
      <Text style={styles.title}>Your table is booked!</Text>
      <Text style={styles.text}>
        Confirmation № <Text style={styles.bold}>{booking.confirmationNumber}</Text>
      </Text>
      <Text style={styles.text}>{formatSlot(booking)}</Text>
      <Text style={styles.text}>{dishesLine}</Text>
      {late === "1" && <Text style={styles.error}>Dishes were not saved: too late to order.</Text>}

      <View style={styles.buttons}>
        <BigButton label="My bookings" onPress={() => router.navigate("/bookings")} />
        <BigButton label="Home" onPress={() => router.navigate("/")} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
    padding: 16,
  },
  content: {
    alignItems: "center",
    paddingBottom: 32,
    gap: 12,
  },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.terracotta,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  check: {
    fontSize: 64,
    fontWeight: "bold",
    color: Colors.cream,
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
    textAlign: "center",
    marginBottom: 8,
  },
  text: {
    fontSize: FontSizes.body,
    color: Colors.brown,
    textAlign: "center",
  },
  bold: {
    fontWeight: "bold",
  },
  error: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.danger,
    textAlign: "center",
  },
  buttons: {
    alignSelf: "stretch",
    gap: 12,
    marginTop: 16,
  },
});
