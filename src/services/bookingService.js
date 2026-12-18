import AsyncStorage from "@react-native-async-storage/async-storage";

import { tableIsFree, tables } from "@/data/tables";
import { minutesUntil } from "@/utils/date-time";

// Keys used in AsyncStorage.
const BOOKINGS_KEY = "bookings";
const COUNTER_KEY = "confirmationCounter";
const KITCHEN_KEY = "kitchenOrders";

// The saved bookings, newest first. Empty list when nothing is saved.
export async function getBookings() {
  const text = await AsyncStorage.getItem(BOOKINGS_KEY);
  return text ? JSON.parse(text) : [];
}

// One booking by its confirmation number, or null.
export async function getBooking(confirmationNumber) {
  const bookings = await getBookings();
  return bookings.find((b) => b.confirmationNumber === confirmationNumber) || null;
}

async function saveBookings(list) {
  await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(list));
}

// Counts up from 1000, so the first number is "SRK-1001". Never gives a number twice.
async function nextConfirmationNumber() {
  const text = await AsyncStorage.getItem(COUNTER_KEY);
  const next = (text ? Number(text) : 1000) + 1;
  await AsyncStorage.setItem(COUNTER_KEY, String(next));
  return "SRK-" + next;
}

// Find the smallest free table that fits the guests. Returns a table or null.
export async function findFreeTable(date, time, guests) {
  const bookings = await getBookings();
  const fitting = tables
    .filter((table) => table.seats >= guests)
    .sort((a, b) => a.seats - b.seats);
  const free = fitting.find((table) => tableIsFree(table, date, time, bookings));
  return free || null;
}

// Simulates the kitchen: saves the pre-order in a list. No network.
export async function sendPreOrder(preOrder) {
  const text = await AsyncStorage.getItem(KITCHEN_KEY);
  const orders = text ? JSON.parse(text) : [];
  orders.push(preOrder);
  await AsyncStorage.setItem(KITCHEN_KEY, JSON.stringify(orders));
  return "received";
}

// Saves a booking. Returns the booking, or null when the table is taken.
export async function createBooking(customer, slot, dishes) {
  const bookings = await getBookings();
  const table = tables.find((t) => t.number === slot.tableNumber);
  if (!table || !tableIsFree(table, slot.date, slot.time, bookings)) {
    return null;
  }

  // Dishes must be ordered 2 hours ahead, so for a late slot they are dropped.
  const tooLate = minutesUntil(slot.date, slot.time) < 120;
  const hasDishes = dishes.length > 0 && !tooLate;

  const confirmationNumber = await nextConfirmationNumber();
  let preOrder = null;
  if (hasDishes) {
    preOrder = { placedAt: new Date().toISOString(), items: dishes, confirmationNumber };
    await sendPreOrder(preOrder);
  }

  const booking = {
    date: slot.date,
    time: slot.time,
    guests: slot.guests,
    tableNumber: slot.tableNumber,
    customer,
    status: "confirmed",
    confirmationNumber,
    preOrder,
  };
  await saveBookings([booking, ...bookings]);
  return booking;
}

// Sets the booking to "cancelled". The table is free again.
export async function cancelBooking(confirmationNumber) {
  const bookings = await getBookings();
  const changed = bookings.map((b) =>
    b.confirmationNumber === confirmationNumber ? { ...b, status: "cancelled" } : b
  );
  await saveBookings(changed);
}
