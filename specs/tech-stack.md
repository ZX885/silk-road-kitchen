# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | JavaScript (JSX), no TypeScript. Types are documented with JSDoc comments | Simple to read for a first-year student |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template |
| Data | Mock data in plain JavaScript arrays: `src/data/menu.js` (menu items) and `src/data/tables.js` (tables). No server yet | The restaurant has no API; a fixed list of dishes and tables is enough for v1 |
| Saving bookings | `@react-native-async-storage/async-storage` on the phone | Bookings stay in My Bookings after the app is closed; works on Android, iPhone and web |
| Shared state | React Context (built into React): one `BookingDraftContext` holds the chosen slot and the pre-order dishes while the guest moves between Book, Menu, Dish details and Pre-order. Created in Phase 2 with the dish list, the slot is added in Phase 3 | No extra library needed |
| Styling | React Native `StyleSheet` (see below) | Built in |
| Code check (dev tools only) | `eslint` and `eslint-config-expo`, run with `npx expo lint` | Finds mistakes in JavaScript, since there is no TypeScript; they are not part of the app |

## Look and feel (for Aziza's parents)
- Colours: terracotta `#B5432B` (buttons, active tab), cream `#FFF6E5`
  (background), dark brown `#3B2416` (text), gold `#D9A441` (small highlights,
  status badges), danger red `#B00020` (error messages). Keep them in one file, `src/constants/theme.js`.
- Body text 18 px, titles 24 px or bigger, prices in bold.
- Every button is at least 56 px high and full width where possible.
- Prices are shown as `65 000 UZS` (space between thousands).
- Dark text on light background only; contrast must stay easy to read.

## Data model
The data model follows the class diagram in `docs/uml/class-diagram.jpg`. Each
class is documented with a JSDoc `@typedef` in `src/data/types.js`.

- **MenuItem**: `name`, `category` (Plov, Salads, Drinks), `priceUZS` (int),
  `prepMinutes` (int). We also add `id`, `description` (for example
  "Beef, rice, carrot") and `image` because the Menu screen needs them.
  No methods.
- **Table**: `number` (int), `seats` (int). In code the check is the plain function
  `tableIsFree(table, date, time, bookings)` in `src/data/tables.js`: true when no
  non-cancelled booking uses this table at that date and time.
- **Customer**: `name`, `phone`. Method `makeBooking()` returns a Booking.
- **Booking**: `date`, `time`, `guests`, `status`, plus `confirmationNumber`,
  `tableNumber` and `customer` (needed by My Bookings and the confirmation
  screen). Methods `confirm()` and `cancel()`. A Booking has 0..1 PreOrder
  and reserves 1 Table.
- **Status**: `requested`, `confirmed`, `cancelled`.
- **PreOrder**: `placedAt`, a list of OrderItem and `confirmationNumber` (not in the class
  diagram; added so each kitchen order knows its booking). In code: the plain function
  `preOrderTotal(dishes)` (UZS) in `src/utils/pre-order.js`. Method `startCookingTime()` (booking time minus the longest `prepMinutes`).
- **OrderItem**: `menuItem` and `quantity`. In code: the plain function `orderItemSubtotal(item)`.

The class diagram and sequence diagram use **BookingService** and **Kitchen**.
In code, `src/services/bookingService.js` has `async findFreeTable(date, time, guests)`,
`async getBookings()`, `async createBooking(customer, slot, dishes)` and
`async cancelBooking(number)`; `async sendPreOrder(preOrder)`
simulates the kitchen (it only saves the pre-order, no network).

## Where bookings live
The list of bookings lives in `src/services/bookingService.js` and is saved with
AsyncStorage under the keys `bookings` (newest first), `confirmationCounter` (last
number used, starts at 1000) and `kitchenOrders` (the simulated kitchen). There is no
in-memory list. The list is empty until the first booking is saved.
`tableIsFree` is given this list.

## Known limitations
- **Booking length:** a table is taken only for the exact start time of a
  booking. There is no duration, so a booking at 19:00 does not block the same
  table at 19:30. Accepted for v1 to keep the code simple.

## Project folders
- `src/app/` — screens (Expo Router)
- `src/components/` — small reusable pieces (buttons, dish row, stepper)
- `src/data/` — mock data and JSDoc types
- `src/services/` — booking logic and saving to AsyncStorage (Phase 4)
- `src/context/` — `BookingDraftContext`
- `src/utils/` — small helper functions (for example `formatPrice`)

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.
- Check: `npx expo lint` (there is no TypeScript compile step).

## What we are not using
- No backend server or database in the first version
- No TypeScript (the template's `.tsx` files are converted in Phase 1)
- No state library (Redux, Zustand) and no UI library
- No payment, push notification or map library
- No new library without asking first
