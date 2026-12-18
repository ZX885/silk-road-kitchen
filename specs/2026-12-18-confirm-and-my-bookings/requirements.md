# Requirements — Phase 4: Confirm booking and My bookings

Roadmap: `specs/roadmap.md`, Phase 4. Branch: `phase-4-confirm-and-my-bookings`.

## Goal
The guest taps "Confirm booking" on the Pre-order screen and gets a confirmation
number. Every booking is saved on the phone, so it is still in "My bookings" after
the app is closed. The guest can cancel a booking, and the table is free again.

## Context
- Wireframes in `docs/wireframes/screens2.jpg`: "4-Pre-order" (the "Confirm
  booking" button), "5-Booking confirmed" and "6-My bookings".
- Sequence diagram: the last part (`confirm()` → `createBooking` → `sendPreOrder` →
  "received" → `confirmationNumber` → show confirmation).
- Phase 3 gave us `BookingDraftContext` (`slot`, `customer`, `dishes`),
  `findFreeTable`, `tableIsFree`, `formatSlot`, `minutesUntil`, `BigButton`,
  the Pre-order screen and a `getBookings()` that returns `[]`.

## In scope

### Saving (AsyncStorage)
1. Add `@react-native-async-storage/async-storage` with `npx expo install`
   (already approved in `specs/tech-stack.md`).
2. `src/services/bookingService.js` saves under two keys:
   - `"bookings"`: the list of bookings, newest first.
   - `"confirmationCounter"`: the last number used. When it is missing it counts as
     `1000`, so the first booking is `SRK-1001`. Each booking adds 1. A number is
     never used twice, also after a cancel.
3. `getBookings()` becomes `async` and reads the list from AsyncStorage (`[]` when
   nothing is saved). `findFreeTable` now does `await getBookings()`; the Book
   screen needs no change because `findFreeTable` was already `async`.
4. Add `getBooking(confirmationNumber)` (async): one booking or `null`.

### Service functions (`src/services/bookingService.js`)
5. `async createBooking(customer, slot, dishes)`:
   1. Check again that the table is free: `tableIsFree(table, slot.date, slot.time,
      bookings)` for `slot.tableNumber`. If it is not free, save nothing and return
      `null`.
   2. 2-hour rule: if `minutesUntil(slot.date, slot.time) < 120`, `dishes` is
      ignored, so the booking is saved **without dishes** (decision, see below).
   3. Build the `Booking`: `date`, `time`, `guests`, `tableNumber`, `customer`,
      `status: "confirmed"`, `confirmationNumber` (`"SRK-" + number`) and
      `preOrder`.
   4. `preOrder` is `null` when there are no dishes (or the rule ignored them).
      Otherwise `{ placedAt, items: dishes, confirmationNumber }`, with `placedAt`
      the current time as ISO text, and `await sendPreOrder(preOrder)` is called.
   5. Save the booking and the counter, then return the booking.
6. `async sendPreOrder(preOrder)`: simulates the kitchen. It adds the pre-order
   (every dish with its quantity) to a list saved under the key `"kitchenOrders"`
   and returns `"received"`. No network.
7. `async cancelBooking(confirmationNumber)`: sets the status of that booking to
   `"cancelled"` and saves the list. The `tableIsFree` rule already ignores
   cancelled bookings, so the table is free again at once. The pre-order stays in
   the saved booking; nothing is sent to the kitchen (the kitchen is simulated).

### Pre-order screen (`src/app/preorder.js`, wireframe 4)
8. Add the "Confirm booking" `BigButton` under the Total line, as in the
   wireframe. It is shown below the red 2-hour message and the Total, always
   enabled (a booking with no dishes is allowed), and disabled while saving
   (no double tap).
9. On tap it calls `createBooking(customer, slot, dishes)`:
   - Booking returned: go to `/confirmed` with the number as parameter
     (`router.replace`, so the Pre-order screen is not left in the history), then
     clear the draft (see 15). If dishes were dropped (there were dishes in the
     draft but `booking.preOrder` is `null`), also pass `late=1`.
   - `null` returned: stay on the screen and show the red message "Sorry, this
     table was just taken. Please check availability again." with a button
     "Book a table" to `/book`.

### Booking confirmed screen (`src/app/confirmed.js`, wireframe 5)
10. Registered in `src/app/_layout.js` with the title "Booking confirmed". It reads
    the booking with `getBooking(number)`; no booking → "Booking not found" and a
    "Home" button.
11. Layout from top to bottom, as in the wireframe:
    1. A big circle with a check mark ✓.
    2. "Your table is booked!" (title, bold).
    3. "Confirmation № SRK-1001" (the number bold).
    4. The summary line from `formatSlot`, for example `Fri 18 Dec · 19:00 · 4 guests`.
    5. The dishes line, for example `1 Plov, 2 Achichuk salad · 115 000 UZS`
       (quantity, then the dish name, comma between dishes, then the total). With no
       dishes the line is "No dishes ordered".
    6. When `late=1`: the line "Dishes were not saved: too late to order." in the
       danger red.
    7. Button "My bookings" (opens the Bookings tab) and button "Home" (opens the
       Home tab), both `BigButton`, full width.
12. The back arrow of the header is the one from the wireframe. It works as the
    default back button (see Risks).

### My bookings screen (`src/app/(tabs)/bookings.js`, wireframe 6)
13. Replaces the "coming soon" screen. The list is read with `getBookings()` every
    time the tab gets focus (`useFocusEffect` from `expo-router`), so a new booking
    shows at once. Scrollable, newest saved first.
14. One card per booking, as in the wireframe:
    1. `Fri 18 Dec · 19:00` (bold).
    2. `4 guests · Table 5`.
    3. A status badge: "Confirmed" or "Cancelled" (gold badge, dark text).
    4. A "Cancel" button on the same row as the badge, only for `confirmed`
       bookings.
    5. For `confirmed` bookings with dishes: `Pre-order: 1 Plov, 2 Achichuk salad`.
       Cancelled cards show only lines 1-3, as in the wireframe.
15. "Cancel" opens a built-in `Modal` (like the Phase 3 select lists, so it also
    works on web) with the text "Cancel this booking?" and two full-width buttons:
    "Yes, cancel" and "No, keep it". "Yes" calls `cancelBooking`, closes the Modal
    and the card shows "Cancelled" without a Cancel button. "No" or the Android
    back button closes it and changes nothing.
16. Empty state: "You have no bookings yet." and a "Book a table" button to `/book`.

### Draft and small changes
17. `BookingDraftContext` gets `clearDraft()`: `slot`, `customer` and `dishes` back
    to `null`, `null` and `[]`. It is called after the guest has moved to the
    Booking confirmed screen.
18. `src/utils/date-time.js`: export the existing `dateLabel(date)` as `formatDate`
    (used by the cards: `"Fri 18 Dec"`).
19. `src/utils/pre-order.js`: add `formatDishes(items)` →
    `"1 Plov, 2 Achichuk salad"`, used by the confirmed screen and the cards.
20. `src/data/types.js`: `Booking` gets `preOrder` (`PreOrder` or `null`);
    `PreOrder` gets `confirmationNumber`; `confirmationNumber` loses the
    "(Phase 4)" note.
21. `src/components/coming-soon.js` is left as it is if another screen still uses
    it; if not, it is removed. (Check with a search before removing.)

## Decisions (from the questions asked)
- **Cancel question is an in-app Modal**, not `Alert.alert`, because the app is
  checked on the web, where the alert buttons do nothing.
- **First number is SRK-1001**, from a counter in AsyncStorage; numbers are never
  reused.
- **Late dishes (open item from Phase 3):** if the slot is less than 2 hours away,
  Confirm booking saves the booking **without dishes**, and the confirmed screen
  says "Dishes were not saved: too late to order." The rule is applied in
  `createBooking`, so no screen can skip it.
- **Table re-checked on confirm.** `createBooking` checks `tableIsFree` again; if
  the table was taken in the meantime nothing is saved.
- **Cards follow the wireframe exactly**, so the confirmation number is not shown on
  the cards (it is on the confirmed screen).

## Design rules for this phase
- Body text 18 px, titles 24 px or more, prices bold; every button 56 px high or
  more and full width where possible (the "Cancel" button on the card is at least
  56 px high).
- Colours only from `src/constants/theme.js`: terracotta buttons, cream background,
  dark brown text, gold badge, `danger` red for errors.
- Prices always as `65 000 UZS`.

## Out of scope
- Payment, reminders, a kitchen screen, editing a booking (cancel and book again).
- Cancel rules (for example "not within 2 hours"). The guest can cancel any
  `confirmed` booking, also a past one.
- `startCookingTime()` (needs the kitchen screen).
- Clearing old bookings; the list only grows.
- Suggested other times.

## Risks and open items
- **Back arrow on the confirmed screen.** After `router.replace`, back goes to the
  Book screen with its old form. Choosing "Choose dishes" there again would need a
  new availability check, which now correctly says "No table" for the same slot, so
  no double booking is possible. Accepted for v1.
- **Clearing the draft too early** would flash "Please book a table first" on the
  Pre-order screen. So `router.replace` comes first and `clearDraft()` right after.
- **AsyncStorage on web** uses `localStorage`; clearing the browser data deletes
  the bookings. Fine for v1.
- **Spec wording to fix at the end of the phase** (both spec and code):
  - `specs/roadmap.md` Phase 4: the button is "My bookings", `createBooking`
    ignores dishes for a late slot, the first number is `SRK-1001`, "Cancel" uses
    an in-app Modal.
  - `specs/tech-stack.md`: the storage keys `bookings`, `confirmationCounter`,
    `kitchenOrders`; `getBookings` and `createBooking` are `async`; `PreOrder`
    has `confirmationNumber` (not in the class diagram, added so each kitchen order
    knows its booking).
- **Stale text:** `src/app/(tabs)/bookings.js` says "phase={7}" in its
  `ComingSoon`; it disappears when the screen is replaced.
- No new library besides the approved AsyncStorage.
