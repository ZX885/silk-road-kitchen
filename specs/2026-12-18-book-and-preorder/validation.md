# Validation — Phase 3: Book a table, availability and Pre-order

Phase 3 can be merged into `main` when every box below is ticked. Checks are
lint and a manual checklist.

## Automatic checks
- [ ] `npx expo lint` passes with no errors.
- [ ] `npx expo start` starts without red errors in the terminal.
- [ ] No new library in `package.json`.
- [ ] No `console.log` and no fake bookings left in the code.

## Where to look
Run `npx expo start`. Check on the **web browser** (press `w`) and on an
**Android phone** with Expo Go. Start at **Home → "Book a table"**.

## Manual checklist

### Book a table (compare with "3-Book a table" in `docs/wireframes/screens2.jpg`)
- [ ] Five rows with the label on the left and the field on the right: Date, Time,
      Guests, Name, Phone.
- [ ] Tapping Date opens a list (Modal) of seven days: today and the next 6,
      labelled like `Fri 18 Dec`. The chosen day shows in the field; today is
      chosen when the screen opens.
- [ ] Tapping Time opens a list of 24 slots from 11:00 to 22:30 in steps of 30
      minutes; none chosen at first ("Choose time" shows). The chosen slot shows
      in the field and is highlighted in the list.
- [ ] On today's date, slots that have already started are greyed out in the list
      and do nothing when tapped. On another date all slots can be tapped.
- [ ] Tapping outside the list or the Android back button closes it without
      changing the value.
- [ ] Guests starts at 2; `-` stops at 1; `+` stops at 8 (greyed out at 8).
- [ ] "Check availability" with no time chosen shows a red message; with an empty
      name shows a red message; with an empty phone shows a red message. No table
      check runs in these cases.
- [ ] With everything filled in, it shows "✓ Table free at 19:00" (the time
      chosen).
- [ ] After a successful check, changing the date, the time or the guests removes
      the message, and "Choose dishes" is disabled again.
- [ ] "Choose dishes" is disabled before a successful check and enabled after.
      It opens the Pre-order screen.

### No table (temporary test)
- [ ] Temporarily make `getBookings()` return one `confirmed` booking for every
      table (numbers 1-6) on today's date at 19:00, then check today 19:00:
      the red message "No table at this time, please choose another time" is
      shown and "Choose dishes" stays disabled.
- [ ] With the same fake list, 19:30 (or another date at 19:00) is still free.
- [ ] With the same fake list but the bookings set to `cancelled`, 19:00 is free
      again.
- [ ] With only table 6 (8 seats) booked at 19:00, 5 guests get a table (table 5
      is free) but 7 or 8 guests show "No table".
- [ ] The fake list and the `console.log` are removed afterwards.

### Pre-order (compare with "4-Pre-order")
- [ ] The top line shows the booking, for example `Fri 18 Dec · 19:00 · 4 guests`.
- [ ] Each dish is on one line: name on the left, `-` quantity `+`, then the
      subtotal at the right.
- [ ] With an empty draft: "No dishes yet. You can book without dishes." and
      `Total: 0 UZS`.
- [ ] "+ Add dish" opens the Menu; the Menu shows "Back to pre-order". Open a dish,
      choose portion 2, "Add to pre-order", go back to the Pre-order screen: the
      dish is listed with quantity 2 and the right subtotal.
- [ ] Adding the same dish again makes one row with a bigger quantity, not two rows.
- [ ] `+` and `-` change the quantity and the subtotal; the total updates at once
      (for example Plov × 1 + Achichuk salad × 2 = 65 000 + 2 × 25 000 =
      `115 000 UZS`).
- [ ] `-` on quantity 1 removes the dish row.
- [ ] The total is in the format `115 000 UZS`.
- [ ] Opening Pre-order with no slot (for example, by going to its address in the
      web browser) shows "Please book a table first" and a working button.

### The 2-hour rule (use today's date; slots later today only)
- [ ] Booking a slot less than 2 hours from now: the red message "Order at least
      2 hours ahead" is shown, "+ Add dish" is disabled and every `+` is disabled.
- [ ] In that case `-` and removing a dish still work, and the booking can
      still go on without dishes.
- [ ] Booking a slot 2 hours or more from now (or another date): no red message;
      "+ Add dish" and every `+` work.
- [ ] A slot exactly 2 hours from now counts as allowed.

### Readability for Aziza's parents
- [ ] Body text about 18 px, titles bigger, prices bold.
- [ ] Date and time fields, list items, guests `-` / `+`, text fields and all action
      buttons are at least 56 px high and easy to tap.
- [ ] Error messages are red and readable on the cream background.
- [ ] Nothing is cut off on a small phone: the Book screen scrolls.

### Specs
- [ ] Phase 3 boxes in `specs/roadmap.md` are ticked.
- [ ] The function names (`tableIsFree`, `orderItemSubtotal`, `preOrderTotal`),
      the `danger` colour and "async `findFreeTable`" are in `specs/roadmap.md`
      and `specs/tech-stack.md`.
- [ ] If code and spec disagreed anywhere else, both were fixed and the owner
      was told.

## Not checked in this phase
- Confirm booking, confirmation number, My bookings, cancel, saving to
  AsyncStorage (Phase 4); the draft is lost when the app closes.
- Suggested other times; iPhone.
