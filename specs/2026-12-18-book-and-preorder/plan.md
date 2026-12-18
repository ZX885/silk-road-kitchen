# Plan — Phase 3: Book a table, availability and Pre-order

Work on branch `phase-3-book-and-preorder`. Do the groups in order; commit after
each group. Keep the code simple enough for a first-year student to read. Do not
start before the owner has approved the three files of this folder.

## 1. Read before coding
1. Read `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`,
   `requirements.md` and the wireframes "3-Book a table" and "4-Pre-order" in
   `docs/wireframes/screens2.jpg`, and the sequence diagram.
2. Check the Expo docs (https://docs.expo.dev/llms.txt) for `router.push` /
   `router.navigate` and for `TextInput` keyboard types.
3. Create the branch `phase-3-book-and-preorder`.

## 2. Types, tables and helpers
1. `src/data/types.js`: typedefs `Table`, `Customer`, `Booking`, `OrderItem`,
   `PreOrder`.
2. `src/data/tables.js`: the 6 tables and `tableIsFree(table, date, time,
   bookings)`.
3. `src/utils/date-time.js`: `getNextDays`, `TIME_SLOTS`, `minutesUntil`,
   `formatSlot`. Build dates with `new Date(year, month - 1, day, hour, minute)`
   (local time) and format `"2026-12-18"` by hand; no library.
4. `src/utils/pre-order.js`: `orderItemSubtotal`, `preOrderTotal`.
5. Commit: "Add tables, types and date helpers".

## 3. Booking service
1. `src/services/bookingService.js`: `getBookings()` (returns `[]`) and
   `async findFreeTable(date, time, guests)`.
2. Commit: "Add findFreeTable".

## 4. Context, Stepper and theme
1. `src/context/booking-draft-context.js`: add `slot`, `customer`, `chooseSlot`,
   `setQuantity`.
2. `src/components/stepper.js`: add the optional `plusDisabled` prop (grey
   button, no action).
3. `src/constants/theme.js`: add `Colors.danger`.
4. Commit: "Add slot to draft, plusDisabled and danger colour".

## 5. Book a table screen
1. Replace `src/app/book.js` with a `ScrollView` form. State: `date`, `time`,
   `guests`, `name`, `phone`, `result` (`null`, a table, or `"none"`), `error`.
2. Date buttons from `getNextDays(7)`; time buttons from `TIME_SLOTS`, greyed
   out when `date` is today and `minutesUntil(date, slot) <= 0`.
3. `Stepper` for guests (min 1, `plusDisabled` at 8); two `TextInput` fields.
4. "Check availability": run the checks, then `await findFreeTable(...)` and show
   the result message. Any change of date, time or guests sets `result` back to
   `null`.
5. "Choose dishes": disabled unless a table was found; calls `chooseSlot({ date,
   time, guests, tableNumber }, { name, phone })` and `router.push("/preorder")`.
6. Commit: "Add Book a table screen".

## 6. Pre-order screen
1. `src/app/preorder.js`: read `slot` and `dishes` from the context. No slot:
   show the "Please book a table first" message and a button to `/book`.
2. Summary line with `formatSlot(slot)`.
3. One row per dish: name, `Stepper` (min 0, `onChange` calls `setQuantity`),
   subtotal with `formatPrice(orderItemSubtotal(item))`.
4. `tooLate = minutesUntil(slot.date, slot.time) < 120`. When true: red
   "Order at least 2 hours ahead" message, "+ Add dish" disabled, each
   `Stepper` gets `plusDisabled`.
5. "+ Add dish" (`router.push("/menu")`), empty text, and "Total:" line with
   `formatPrice(preOrderTotal(dishes))`.
6. Register `preorder` in `src/app/_layout.js` (title "Pre-order").
7. In `src/app/(tabs)/menu.js` show a "Back to pre-order" `BigButton` when
   `slot` is not `null`; it returns to `/preorder`. Check on web and Android that
   the loop Menu, Dish details, "Add to pre-order", back, Pre-order works and the
   new dish is listed. Do not leave the Pre-order screen duplicated in the
   navigation history.
8. Commit: "Add Pre-order screen".

## 7. Check and finish
1. Run `npx expo lint` and fix every error.
2. Run the app (`npx expo start`, press `w`, then Expo Go on Android) and go
   through every item in `validation.md`, including the temporary "no table" test.
   Remove the temporary test code before the last commit.
3. Tick the Phase 3 boxes in `specs/roadmap.md`. Fix the wording of
   `Table.isFree` / `OrderItem.subtotal()` / `PreOrder.total()` there and in
   `specs/tech-stack.md`, add the `danger` colour and "async `findFreeTable`" to
   the tech stack.
4. If code and a spec disagree anywhere else, tell the owner and fix both.
5. Tell the owner how to see the change: Home, "Book a table"; pick a date, a
   time, guests, name and phone; "Check availability"; "Choose dishes"; on
   Pre-order use "+ Add dish", the Menu and the stepper buttons.

## Note
`findFreeTable` can never return `null` in Phase 3 (empty bookings list, 8-seat
table for 8 guests). The "No table" branch is tested by temporarily making
`getBookings()` return a fake list; see `validation.md`.
