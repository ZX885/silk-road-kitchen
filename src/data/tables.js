// The 6 tables of the restaurant.
export const tables = [
  { number: 1, seats: 2 },
  { number: 2, seats: 2 },
  { number: 3, seats: 4 },
  { number: 4, seats: 4 },
  { number: 5, seats: 6 },
  { number: 6, seats: 8 },
];

// True when no booking (that is not cancelled) uses this table at this date and time.
export function tableIsFree(table, date, time, bookings) {
  const taken = bookings.some(
    (b) =>
      b.tableNumber === table.number &&
      b.date === date &&
      b.time === time &&
      b.status !== "cancelled"
  );
  return !taken;
}
