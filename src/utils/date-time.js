// Small helpers for dates and times. Dates are text like "2026-12-18",
// times are text like "19:00". All times are local time.

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// 11:00, 11:30 ... 22:30
export const TIME_SLOTS = [];
for (let hour = 11; hour <= 22; hour++) {
  const h = String(hour).padStart(2, "0");
  TIME_SLOTS.push(h + ":00");
  TIME_SLOTS.push(h + ":30");
}

// "2026-12-18" -> label "Fri 18 Dec"
export function formatDate(date) {
  const [year, month, day] = date.split("-").map(Number);
  const d = new Date(year, month - 1, day);
  return DAY_NAMES[d.getDay()] + " " + day + " " + MONTH_NAMES[month - 1];
}

// Today and the next days: [{ value: "2026-12-18", label: "Fri 18 Dec" }, ...]
export function getNextDays(count) {
  const days = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const value =
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0");
    days.push({ value, label: formatDate(value) });
  }
  return days;
}

// Minutes from now until the slot starts (negative when it has started).
export function minutesUntil(date, time) {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const start = new Date(year, month - 1, day, hour, minute);
  return (start.getTime() - Date.now()) / 60000;
}

// { date, time, guests } -> "Fri 18 Dec · 19:00 · 4 guests"
export function formatSlot(slot) {
  const word = slot.guests === 1 ? "guest" : "guests";
  return formatDate(slot.date) + " · " + slot.time + " · " + slot.guests + " " + word;
}
