# Requirements — Phase 3: Book a table, availability and Pre-order

Roadmap: `specs/roadmap.md`, Phase 3. Branch: `phase-3-book-and-preorder`.

## Goal
The guest can pick a date, a time and a number of guests, enter name and phone,
check that a table is free, and then open the Pre-order screen to see and change
the dishes, with a total in UZS. The 2-hour rule is enforced. Confirming the
booking is Phase 4.

## Context
- Wireframes: "3-Book a table" and "4-Pre-order" in `docs/wireframes/screens2.jpg`.
- UML: class diagram (`Table`, `Booking`, `PreOrder`, `OrderItem`) and the first
  two parts of the sequence diagram (`chooseSlot` / `findFreeTable` and the
  `addDish` loop).
- Phase 2 gave us `BookingDraftContext` (`dishes`, `addDish`), `Stepper`,
  `BigButton`, `formatPrice`, the Menu and Dish details screens, and the empty
  route `src/app/book.js` (shows "coming soon").

## In scope

### Data and helpers
1. `src/data/types.js`: add JSDoc `@typedef` for `Table`, `Customer`, `Booking`
   (`date`, `time`, `guests`, `status`, `confirmationNumber`, `tableNumber`,
   `customer`), `OrderItem` and `PreOrder`.
2. `src/data/tables.js`: 6 mock tables, number 1-6, seats 2, 2, 4, 4, 6, 8.
   Also `tableIsFree(table, date, time, bookings)`: true when no booking in
   `bookings` has this table number, the same date and time, and a status other
   than `cancelled`.
3. `src/services/bookingService.js`:
   - `getBookings()` returns `[]` for now (Phase 4 replaces it with AsyncStorage).
   - `findFreeTable(date, time, guests)` is `async`. It gets the bookings, takes
     the tables with `seats >= guests`, smallest first, and returns the first one
     where `tableIsFree` is true, or `null`. (It is `async` now so Phase 4 does
     not have to change the screens.)
4. `src/utils/date-time.js`:
   - `getNextDays(7)`: today and the next 6 days, each `{ value: "2026-12-18",
     label: "Fri 18 Dec" }`.
   - `TIME_SLOTS`: `"11:00"`, `"11:30"` ... `"22:30"` (24 slots).
   - `minutesUntil(date, time)`: minutes from now to the start of the slot (can be
     negative).
   - `formatSlot(slot)`: `"Fri 18 Dec · 19:00 · 4 guests"`.
5. `src/utils/pre-order.js`: `orderItemSubtotal(item)` (price × quantity) and
   `preOrderTotal(dishes)` (sum of subtotals).

### Draft context
6. `BookingDraftContext` gets: `slot` (`{ date, time, guests, tableNumber }` or
   `null`), `customer` (`{ name, phone }` or `null`), `chooseSlot(slot, customer)`
   and `setQuantity(menuItemId, quantity)` (quantity 0 removes the dish).
   `addDish` stays as it is.

### Book a table screen (`src/app/book.js`, wireframe 3)
7. Layout as in the wireframe: five rows, the label on the left (Date, Time,
   Guests, Name, Phone) and the field on the right.
8. Date: a select-style field. Tapping it opens a list of the next 7 days in a
   built-in `Modal` (no library); the chosen day shows in the field. Today is
   selected when the screen opens.
9. Time: a select-style field with a list of 24 slots, 11:00-22:30. Nothing is
   selected when the screen opens. For today, slots that have already started are
   greyed out in the list and cannot be chosen.
10. Guests: `Stepper` inline in its row, from 1 to 8 (starts at 2), the `+` is
    disabled at 8. Name and phone: two `TextInput` fields (the phone uses the
    phone keyboard).
11. "Check availability" button. Checks, in this order, with a red message under
    the button: time chosen, name not empty, phone not empty (guests is already
    1 or more). If all pass, it calls `findFreeTable` and shows either
    "✓ Table free at 19:00" or "No table at this time, please choose another
    time" (red).
12. Changing the date, time or guests clears the result, so the guest must check
    again.
13. "Choose dishes" button: enabled only after a free table was found. It calls
    `chooseSlot` (with the table number) and opens the Pre-order screen.

### Pre-order screen (`src/app/preorder.js`, wireframe 4)
14. Top line: the booking summary, for example `Fri 18 Dec · 19:00 · 4 guests`.
15. One row per dish in the draft, all on one line: name on the left, `Stepper`
    (min 0, so `-` on 1 removes the dish) and the subtotal in UZS on the right.
16. "+ Add dish" button opens the Menu tab (the loop from the sequence diagram).
    After "Add to pre-order" in Dish details, going back to Pre-order shows the
    new dish. The Menu screen shows a "Back to pre-order" button when a slot is
    in the draft, so the guest does not get lost.
17. "Total: 115 000 UZS" updates when quantities change.
18. With no dishes the screen shows "No dishes yet. You can book without dishes."
    and the total `0 UZS`.
19. 2-hour rule: when the booking starts in less than 120 minutes, the red
    message "Order at least 2 hours ahead" is shown, "+ Add dish" is disabled
    and the `+` of every dish row is disabled. `-` and removing still work. When
    the booking is 2 hours or more ahead, the message is not shown.
20. If the screen is opened with no slot in the draft, it shows "Please book a
    table first" and a button to the Book screen.

### Small changes to existing files
21. `Stepper` gets an optional prop `plusDisabled` (the `+` is greyed out and
    does nothing).
22. `src/constants/theme.js` gets one new colour, `Colors.danger` (red), for the
    error messages.
23. `src/app/_layout.js` registers the `preorder` screen with the title
    "Pre-order".

## Decisions (from the questions asked)
- **No suggested times.** The wireframe shows "No table; try 19:30 / 20:00", but
  the roadmap puts suggestions under "Later". Phase 3 follows the roadmap and
  shows only "No table at this time, please choose another time".
- **2-hour rule blocks adding only.** `-` and removing still work; a booking
  without dishes is always allowed.
- **Past slots on today** are shown greyed out and cannot be chosen.
- **6 tables, up to 8 guests.** `findFreeTable` returns the smallest free table
  that fits the group.

## Design rules for this phase
- Body text 18 px, titles 24 px or more, prices bold, every button, select field, list
  item, text field and stepper button at least 56 px high.
- Brand colours from `src/constants/theme.js` plus the one new `danger` red.
  The select fields are white with a brown border; in their lists the chosen
  item is terracotta with cream text and greyed-out slots are grey.
- Prices always as `65 000 UZS`.

## Out of scope
- "Confirm booking" button, `createBooking`, `sendPreOrder`, confirmation number,
  the Booking confirmed screen, My bookings, cancel, AsyncStorage (Phase 4).
- Suggested alternative times, a date-picker library, booking length (see
  Known limitations in `specs/tech-stack.md`).
- Clearing the draft (Phase 4 does it after confirming).

## Risks and open items
- **No-table case cannot happen yet.** Until Phase 4 saves a booking, the list
  is empty and 8 guests fit the largest table, so every check says "free". The
  "No table" message is tested with a temporary fake booking list (see
  `validation.md`).
- **Spec wording to fix at the end of the phase** (code and spec differ, so both
  are fixed): `tech-stack.md` and the roadmap talk about methods `Table.isFree`,
  `OrderItem.subtotal()` and `PreOrder.total()`. The code uses plain functions
  `tableIsFree`, `orderItemSubtotal` and `preOrderTotal` because the mock data
  is plain objects. The tech stack also gets the `danger` colour and
  "`findFreeTable` is async".
- **Dishes added before booking.** A guest can add dishes in the Menu before
  booking a table. They stay in the draft and show on Pre-order. If the slot is
  less than 2 hours ahead, Phase 4 must decide what "Confirm booking" does with
  them.
- **The "coming soon" text** in `src/app/book.js` says Phase 4; it disappears
  when the screen is replaced.
- No new library is needed (`TextInput`, `ScrollView` and `Modal` are built in).
