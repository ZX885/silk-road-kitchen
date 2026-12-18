import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import BigButton from "@/components/big-button";
import { Colors, FontSizes } from "@/constants/theme";
import { cancelBooking, getBookings } from "@/services/bookingService";
import { formatDate } from "@/utils/date-time";
import { formatDishes } from "@/utils/pre-order";

export default function Bookings() {
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [loaded, setLoaded] = useState(false);
  // The confirmation number of the booking we ask about, or null.
  const [cancelling, setCancelling] = useState(null);

  async function loadBookings() {
    setBookings(await getBookings());
    setLoaded(true);
  }

  // Read the list every time the tab is opened.
  useFocusEffect(
    useCallback(() => {
      loadBookings();
    }, [])
  );

  async function confirmCancel() {
    const number = cancelling;
    setCancelling(null);
    await cancelBooking(number);
    await loadBookings();
  }

  if (!loaded) {
    return <View style={styles.screen} />;
  }

  if (bookings.length === 0) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>You have no bookings yet.</Text>
        <BigButton label="Book a table" onPress={() => router.push("/book")} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.list}>
        {bookings.map((booking) => {
          const confirmed = booking.status === "confirmed";
          return (
            <View key={booking.confirmationNumber} style={styles.card}>
              <Text style={styles.bold}>
                {formatDate(booking.date)} · {booking.time}
              </Text>
              <Text style={styles.text}>
                {booking.guests} {booking.guests === 1 ? "guest" : "guests"} · Table{" "}
                {booking.tableNumber}
              </Text>
              {confirmed && booking.preOrder && (
                <Text style={styles.text}>Pre-order: {formatDishes(booking.preOrder.items)}</Text>
              )}
              <View style={styles.row}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{confirmed ? "Confirmed" : "Cancelled"}</Text>
                </View>
                {confirmed && (
                  <View style={styles.cancelButton}>
                    <BigButton
                      label="Cancel"
                      onPress={() => setCancelling(booking.confirmationNumber)}
                    />
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>

      <Modal
        visible={cancelling !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setCancelling(null)}>
        <Pressable style={styles.backdrop} onPress={() => setCancelling(null)}>
          <View style={styles.sheet}>
            <Text style={styles.title}>Cancel this booking?</Text>
            <BigButton label="Yes, cancel" onPress={confirmCancel} />
            <View style={styles.space} />
            <BigButton label="No, keep it" onPress={() => setCancelling(null)} />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
    padding: 16,
  },
  list: {
    gap: 12,
    paddingBottom: 32,
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: Colors.gold,
    borderRadius: 12,
    padding: 16,
    gap: 6,
  },
  bold: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.brown,
  },
  text: {
    fontSize: FontSizes.body,
    color: Colors.brown,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  badge: {
    backgroundColor: Colors.gold,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.brown,
  },
  cancelButton: {
    width: 140,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(59, 36, 22, 0.5)",
    justifyContent: "center",
    padding: 24,
  },
  sheet: {
    backgroundColor: Colors.cream,
    borderRadius: 12,
    padding: 16,
  },
  space: {
    height: 12,
  },
});
