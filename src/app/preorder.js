import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import BigButton from "@/components/big-button";
import Stepper from "@/components/stepper";
import { Colors, FontSizes } from "@/constants/theme";
import { useBookingDraft } from "@/context/booking-draft-context";
import { createBooking } from "@/services/bookingService";
import { formatSlot, minutesUntil } from "@/utils/date-time";
import { formatPrice } from "@/utils/format-price";
import { orderItemSubtotal, preOrderTotal } from "@/utils/pre-order";

export default function PreOrder() {
  const router = useRouter();
  const { slot, customer, dishes, setQuantity, clearDraft } = useBookingDraft();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  if (!slot) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>Please book a table first</Text>
        <BigButton label="Book a table" onPress={() => router.replace("/book")} />
      </View>
    );
  }

  // The kitchen needs 2 hours, so dishes cannot be added later than that.
  const tooLate = minutesUntil(slot.date, slot.time) < 120;

  function addDish() {
    if (tooLate) {
      return;
    }
    router.push("/menu");
  }

  async function confirmBooking() {
    if (saving) {
      return;
    }
    setSaving(true);
    setError("");
    const booking = await createBooking(customer, slot, dishes);
    if (!booking) {
      setError("Sorry, this table was just taken. Please check availability again.");
      setSaving(false);
      return;
    }
    // Some dishes were in the list but the booking has none: it was too late.
    const late = dishes.length > 0 && !booking.preOrder ? "1" : "0";
    router.replace({
      pathname: "/confirmed",
      params: { number: booking.confirmationNumber, late },
    });
    clearDraft();
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.summary}>{formatSlot(slot)}</Text>

      {tooLate && <Text style={styles.error}>Order at least 2 hours ahead</Text>}

      {dishes.length === 0 && (
        <Text style={styles.text}>No dishes yet. You can book without dishes.</Text>
      )}

      {dishes.map((item) => (
        <View key={item.menuItem.id} style={styles.row}>
          <Text style={styles.dishName}>{item.menuItem.name}</Text>
          <Stepper
            value={item.quantity}
            min={0}
            plusDisabled={tooLate}
            onChange={(quantity) => setQuantity(item.menuItem.id, quantity)}
          />
          <Text style={styles.price}>{formatPrice(orderItemSubtotal(item))}</Text>
        </View>
      ))}

      <View style={styles.space} />
      <BigButton label="+ Add dish" disabled={tooLate} onPress={addDish} />

      <Text style={styles.total}>Total: {formatPrice(preOrderTotal(dishes))}</Text>

      {error !== "" && (
        <View style={styles.errorBox}>
          <Text style={styles.error}>{error}</Text>
          <BigButton label="Book a table" onPress={() => router.replace("/book")} />
        </View>
      )}

      <View style={styles.space} />
      <BigButton label="Confirm booking" disabled={saving} onPress={confirmBooking} />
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
    paddingBottom: 32,
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
    marginBottom: 16,
  },
  summary: {
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
    marginBottom: 16,
  },
  text: {
    fontSize: FontSizes.body,
    color: Colors.brown,
  },
  error: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.danger,
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gold,
    gap: 8,
  },
  dishName: {
    flex: 1,
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.brown,
  },
  price: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.brown,
    textAlign: "right",
  },
  errorBox: {
    marginTop: 16,
  },
  space: {
    height: 16,
  },
  total: {
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
    textAlign: "right",
    marginTop: 16,
  },
});
