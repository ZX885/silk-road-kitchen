import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import BigButton from "@/components/big-button";
import Stepper from "@/components/stepper";
import { Colors, FontSizes, MIN_BUTTON_HEIGHT } from "@/constants/theme";
import { useBookingDraft } from "@/context/booking-draft-context";
import { findFreeTable } from "@/services/bookingService";
import { TIME_SLOTS, getNextDays, minutesUntil } from "@/utils/date-time";

const days = getNextDays(7);

export default function Book() {
  const router = useRouter();
  const { chooseSlot } = useBookingDraft();

  const [date, setDate] = useState(days[0].value);
  const [time, setTime] = useState(null);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  // result is null (not checked), a table (free) or "none" (no table)
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Changing date, time or guests means the guest must check again.
  function changeDate(value) {
    setDate(value);
    setResult(null);
  }

  function changeTime(value) {
    setTime(value);
    setResult(null);
  }

  function changeGuests(value) {
    setGuests(value);
    setResult(null);
  }

  async function checkAvailability() {
    setResult(null);
    if (!time) {
      setError("Please choose a time.");
      return;
    }
    if (name.trim() === "") {
      setError("Please enter your name.");
      return;
    }
    if (phone.trim() === "") {
      setError("Please enter your phone number.");
      return;
    }
    setError("");
    const table = await findFreeTable(date, time, guests);
    setResult(table || "none");
  }

  function chooseDishes() {
    // Only go on when a free table was found.
    if (!result || result === "none") {
      return;
    }
    chooseSlot(
      { date, time, guests, tableNumber: result.number },
      { name: name.trim(), phone: phone.trim() }
    );
    router.push("/preorder");
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Date</Text>
      <View style={styles.wrap}>
        {days.map((day) => (
          <Pressable
            key={day.value}
            onPress={() => changeDate(day.value)}
            style={[styles.choice, day.value === date && styles.selected]}>
            <Text style={[styles.choiceText, day.value === date && styles.selectedText]}>
              {day.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.heading}>Time</Text>
      <View style={styles.wrap}>
        {TIME_SLOTS.map((slotTime) => {
          const past = days[0].value === date && minutesUntil(date, slotTime) <= 0;
          const selected = slotTime === time;
          return (
            <Pressable
              key={slotTime}
              onPress={past ? undefined : () => changeTime(slotTime)}
              style={[
                styles.choice,
                styles.timeChoice,
                selected && styles.selected,
                past && styles.past,
              ]}>
              <Text
                style={[
                  styles.choiceText,
                  selected && styles.selectedText,
                  past && styles.pastText,
                ]}>
                {slotTime}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.heading}>Guests</Text>
      <Stepper value={guests} onChange={changeGuests} min={1} plusDisabled={guests >= 8} />

      <Text style={styles.heading}>Your name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Name"
        placeholderTextColor="#8A7B6E"
      />

      <Text style={styles.heading}>Phone</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        placeholder="+998 90 123 45 67"
        placeholderTextColor="#8A7B6E"
        keyboardType="phone-pad"
      />

      <View style={styles.space} />
      <BigButton label="Check availability" onPress={checkAvailability} />

      {error !== "" && <Text style={styles.error}>{error}</Text>}
      {result === "none" && (
        <Text style={styles.error}>No table at this time, please choose another time</Text>
      )}
      {result !== null && result !== "none" && (
        <Text style={styles.ok}>✓ Table free at {time}</Text>
      )}

      <View style={styles.space} />
      <BigButton label="Choose dishes" onPress={chooseDishes} disabled={!result || result === "none"} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  heading: {
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
    marginTop: 16,
    marginBottom: 8,
  },
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  choice: {
    minHeight: MIN_BUTTON_HEIGHT,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.brown,
    backgroundColor: Colors.cream,
    alignItems: "center",
    justifyContent: "center",
  },
  timeChoice: {
    minWidth: 80,
  },
  selected: {
    backgroundColor: Colors.terracotta,
    borderColor: Colors.terracotta,
  },
  past: {
    backgroundColor: "#E4DCCF",
    borderColor: "#BDB3A6",
  },
  choiceText: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.brown,
  },
  selectedText: {
    color: Colors.cream,
  },
  pastText: {
    color: "#8A7B6E",
  },
  input: {
    minHeight: MIN_BUTTON_HEIGHT,
    borderWidth: 2,
    borderColor: Colors.brown,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: FontSizes.body,
    color: Colors.brown,
    backgroundColor: "#FFFFFF",
  },
  space: {
    height: 16,
  },
  error: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.danger,
    marginTop: 12,
  },
  ok: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.brown,
    marginTop: 12,
  },
});
