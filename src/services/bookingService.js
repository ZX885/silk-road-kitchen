import { tableIsFree, tables } from "@/data/tables";

// The list of bookings. Empty for now; Phase 4 reads it from AsyncStorage.
export function getBookings() {
  return [];
}

// Find the smallest free table that fits the guests. Returns a table or null.
export async function findFreeTable(date, time, guests) {
  const bookings = getBookings();
  const fitting = tables
    .filter((table) => table.seats >= guests)
    .sort((a, b) => a.seats - b.seats);
  const free = fitting.find((table) => tableIsFree(table, date, time, bookings));
  return free || null;
}
