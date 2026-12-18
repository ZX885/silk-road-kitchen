# Plan — Phase 4: Confirm booking and My bookings

Work on branch `phase-4-confirm-and-my-bookings`. Do the groups in order; commit
after each group. Keep the code simple enough for a first-year student to read. Do
not start before the owner has approved the three files of this folder.

## 1. Read before coding
1. Read `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`,
   `requirements.md` and the wireframes "4-Pre-order", "5-Booking confirmed" and
   "6-My bookings" in `docs/wireframes/screens2.jpg`, and the sequence diagram.
2. Check the Expo docs (https://docs.expo.dev/llms.txt) for the AsyncStorage
   install, `useFocusEffect` and `router.replace` / `router.navigate`.
3. Create the branch `phase-4-confirm-and-my-bookings`.

## 2. AsyncStorage and the booking service
1. `npx expo install @react-native-async-storage/async-storage`.
2. `src/data/types.js`: `Booking.preOrder`, `PreOrder.confirmationNumber`.
3. `src/services/bookingService.js`:
   - `getBookings()` (async, key `"bookings"`), `getBooking(number)`.
   - a small private `saveBookings(list)` and a private `nextConfirmationNumber()`
     (key `"confirmationCounter"`, starts at 1000, returns `"SRK-1001"` first).
   - `createBooking`, `sendPreOrder` (key `"kitchenOrders"`), `cancelBooking`.
   - `findFreeTable` uses `await getBookings()`.
4. Commit: "Save bookings with AsyncStorage".

## 3. Helpers and draft
1. `src/utils/date-time.js`: export `formatDate`.
2. `src/utils/pre-order.js`: `formatDishes(items)`.
3. `src/context/booking-draft-context.js`: `clearDraft()`.
4. Commit: "Add formatDishes and clearDraft".

## 4. Confirm booking button
1. `src/app/preorder.js`: state `saving` and `error`; the "Confirm booking" button
   under the Total; the red "table was just taken" message with a "Book a table"
   button.
2. On success: `router.replace({ pathname: "/confirmed", params: { number, late } })`,
   then `clearDraft()`.
3. Commit: "Add Confirm booking button".

## 5. Booking confirmed screen
1. `src/app/confirmed.js` as in requirements 10-11 (check circle, texts, two
   buttons). "My bookings" goes to `/bookings`, "Home" goes to `/`.
2. Register `confirmed` in `src/app/_layout.js` (title "Booking confirmed").
3. Commit: "Add Booking confirmed screen".

## 6. My bookings screen
1. Replace `src/app/(tabs)/bookings.js`: load with `useFocusEffect`, `ScrollView`
   (or `FlatList`) of cards, status badge, "Cancel" button, empty state.
2. A `Modal` with "Cancel this booking?" / "Yes, cancel" / "No, keep it".
   Keep the card in its own small component only if the file gets long
   (`src/components/booking-card.js`).
3. Commit: "Add My bookings with cancel".

## 7. Check and finish
1. Run `npx expo lint` and fix every error.
2. Run the app (`npx expo start`, press `w`, then Expo Go on Android) and go
   through every item in `validation.md`.
3. Search for `ComingSoon` uses; remove `src/components/coming-soon.js` if no
   screen uses it any more.
4. Tick the Phase 4 boxes in `specs/roadmap.md` and fix the wording listed under
   "Spec wording to fix" in `requirements.md` (roadmap and tech stack).
5. If code and a spec disagree anywhere else, tell the owner and fix both.
6. Tell the owner how to see the change: Home, "Book a table", fill the form,
   "Check availability", "Choose dishes", add a dish, "Confirm booking"; on the
   confirmed screen tap "My bookings"; on a card tap "Cancel", then "Yes, cancel".
   Close and reopen the app: the bookings are still there.
