# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own, on its own git branch. The order follows the user flow in
`docs/wireframes/user-flow.jpg` and the sequence diagram in
`docs/uml/sequence-diagram.jpg`. The Menu comes first because "+ Add dish" in the
Pre-order screen needs it.

## Phase 1 — Home screen
- [ ] Remove the example code of the Expo template (`npm run reset-project`)
- [ ] Convert the project to JavaScript (`.js` / `.jsx`) and remove TypeScript
      files and settings
- [ ] Tab bar with Home, Menu and Bookings (the screen title of the Bookings
      tab is "My bookings"), with the brand colours
- [ ] Home screen as in `docs/wireframes/screens1.jpg`: restaurant name, photo,
      "Open daily 11:00-23:00", "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [ ] `src/data/types.js` with JSDoc for `MenuItem`, and mock data in
      `src/data/menu.js` (at least Plov, Samsa, Achichuk salad, one drink)
- [ ] Menu screen with category buttons (Plov, Salads, Drinks) that filter the list
- [ ] Each row shows photo, name, short description and price in UZS
      (for example `65 000 UZS`)
- [ ] Tapping a row opens the dish details route (a placeholder is enough)

## Phase 3 — Dish details
- [ ] Dish details screen: back arrow, big photo, name, price, and
      "Ready in about 60 minutes" from `prepMinutes`
- [ ] Portion selector with - and + buttons (minimum 1)
- [ ] `BookingDraftContext` with `addDish(menuItem, quantity)` and the dish list
- [ ] "Add to pre-order" button adds the dish to the draft and shows a short
      confirmation

## Phase 4 — Book a table and check availability
- [ ] `Table` and `Booking` types and mock tables in `src/data/tables.js`
- [ ] Book a table screen as in wireframe 3: date chosen with buttons for the
      next 7 days, time chosen with buttons for 30-minute slots from 11:00 to
      22:30 (no date-picker library, no typing), guests (- / +), name, phone,
      with simple checks (name and phone not empty, guests at least 1)
- [ ] `findFreeTable(date, time, guests)` in `src/services/bookingService.js`
      using `Table.isFree`; returns a table or `null`
- [ ] "Check availability" shows "Table free at 19:00" or
      "No table, try 19:30 / 20:00" (the next free times) and tapping a suggested
      time fills the time field
- [ ] "Choose dishes" button is enabled only when a table is free; it saves the
      slot in the context and opens the Pre-order screen

## Phase 5 — Pre-order
- [ ] Pre-order screen as in wireframe 4: booking summary line, one row per dish
      with - / + and price, "+ Add dish" opening the Menu
- [ ] `OrderItem.subtotal()` and `PreOrder.total()`; the total in UZS updates
      when quantities change; minus on quantity 1 removes the dish
- [ ] 2-hour rule: if the booking starts in less than 2 hours, dishes cannot be
      added and the message "Order at least 2 hours ahead" is shown in red
      (a booking with no dishes is still allowed)
- [ ] The loop of the sequence diagram works: Menu, Dish details, "Add to
      pre-order" and back to the Pre-order screen with the new dish listed

## Phase 6 — Confirm booking
- [ ] `createBooking(customer, slot, dishes)` creates a `Booking` with status
      `confirmed`, a `PreOrder` (when there are dishes) and a confirmation
      number like `SRK-1042`; the counter and the bookings list are kept in
      memory (AsyncStorage is added only in Phase 7)
- [ ] `sendPreOrder(preOrder)` simulates the kitchen: it records the dish list
      and quantities and returns "received"
- [ ] "Confirm booking" button on the Pre-order screen runs the steps above
- [ ] Booking confirmed screen as in wireframe 5: check mark, "Your table is
      booked!", number, date, time, guests, dishes and total, with "My Bookings"
      and "Home" buttons; the draft is cleared afterwards

## Phase 7 — My bookings (save and cancel)
- [ ] Add `@react-native-async-storage/async-storage` (already approved) and save
      every booking and the confirmation counter so they stay after the app is
      closed; saving replaces the in-memory list from Phases 4-6
- [ ] "My bookings" screen (Bookings tab) as in wireframe 6: one card per booking with date, time,
      guests, table number, status badge and the pre-order list
- [ ] "Cancel" button with a confirm question; it sets status `cancelled`, so the
      table is free again in `Table.isFree`
- [ ] Empty state text when there are no bookings yet

Later (not planned yet): online payment, reminders, a kitchen screen, reviews,
loyalty points.
