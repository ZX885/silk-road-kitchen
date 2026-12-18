import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import BigButton from "@/components/big-button";
import SelectField from "@/components/select-field";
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

  const dateOptions = days.map((day) => ({ value: day.value, label: day.label }));
  const timeOptions = TIME_SLOTS.map((slotTime) => ({
    value: slotTime,
    label: slotTime,
    // On today, slots that have already started cannot be chosen.
    disabled: date === days[0].value && minutesUntil(date, slotTime) <= 0,
  }));

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.row}>
        <Text style={styles.label}>Date</Text>
        <SelectField value={date} options={dateOptions} onSelect={changeDate} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Time</Text>
        <SelectField
          value={time}
          placeholder="Choose time"
          options={timeOptions}
          onSelect={changeTime}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Guests</Text>
        <View style={styles.field}>
          <Stepper value={guests} onChange={changeGuests} min={1} plusDisabled={guests >= 8} />
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={[styles.input, styles.field]}
          value={name}
          onChangeText={setName}
          placeholder="Name"
          placeholderTextColor="#8A7B6E"
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={[styles.input, styles.field]}
          value={phone}
          onChangeText={setPhone}
          placeholder="+998 90 123 45 67"
          placeholderTextColor="#8A7B6E"
          keyboardType="phone-pad"
        />
      </View>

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
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  label: {
    width: 90,
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
  },
  field: {
    flex: 1,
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
