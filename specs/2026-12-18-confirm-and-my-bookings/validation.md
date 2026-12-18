# Validation — Phase 4: Confirm booking and My bookings

Phase 4 can be merged into `main` when every box below is ticked. Checks are lint
and a manual checklist.

## Automatic checks
- [ ] `npx expo lint` passes with no errors.
- [ ] `npx expo start` starts without red errors in the terminal.
- [ ] The only new library in `package.json` is
      `@react-native-async-storage/async-storage`.
- [ ] No `console.log`, no fake bookings and no leftover test code in the code.

## Where to look
Run `npx expo start`. Check on the **web browser** (press `w`) and on an
**Android phone** with Expo Go. Start at **Home → "Book a table"**, then use the
**Bookings** tab. For a clean start, clear the saved data (web: browser site
data; Android: clear Expo Go storage or reinstall).

## Manual checklist

### Confirm booking (compare with "4-Pre-order")
- [ ] The "Confirm booking" button is under the Total line, full width, at least
      56 px high.
- [ ] With dishes, a slot 2 hours or more ahead: tapping it opens the Booking
      confirmed screen.
- [ ] With no dishes: it also works (a booking without dishes is allowed).
- [ ] While saving, the button cannot be tapped twice (only one booking is made).
- [ ] After confirming, going back never shows the Pre-order screen with an empty
      draft, and starting a new booking begins with no old dishes in the Pre-order
      list.

### Booking confirmed (compare with "5-Booking confirmed")
- [ ] From the top: circle with ✓, "Your table is booked!", "Confirmation №
      SRK-1001" (number bold), `Fri 18 Dec · 19:00 · 4 guests`, the dishes line
      with the total (for example `1 Plov, 2 Achichuk salad · 115 000 UZS`), then
      the buttons "My bookings" and "Home".
- [ ] The first booking after a clean start is `SRK-1001`, the next `SRK-1002`.
- [ ] A booking with no dishes shows "No dishes ordered".
- [ ] "My bookings" opens the Bookings tab and the new booking is the top card.
- [ ] "Home" opens the Home screen.
- [ ] Opening `/confirmed` with no or a wrong number (web address) shows "Booking
      not found" and a working "Home" button.

### Late dishes (today, a slot less than 2 hours from now)
- [ ] The red "Order at least 2 hours ahead" shows on the Pre-order screen. Remove
      no dish, tap "Confirm booking" with dishes still in the list.
- [ ] The booking is saved **without dishes**: the confirmed screen says "No dishes
      ordered" and "Dishes were not saved: too late to order." in red.
- [ ] The card in My bookings has no "Pre-order:" line.
- [ ] A slot 2 hours or more ahead with dishes does not show the red line.

### Table taken (double booking) — optional
These two checks are optional: the case is hard to reach in the normal flow. They
do not block the merge.

- [ ] Book table X for a slot, then go back to the Book screen (back arrow), choose
      "Choose dishes" without checking again, and tap "Confirm booking" for the
      same slot and same table: nothing is saved, the red message "Sorry, this
      table was just taken. Please check availability again." and a "Book a
      table" button are shown. (If the screen flow makes this impossible to
      reach, test by booking the same slot twice in two browser tabs.)
- [ ] After "Check availability" again for the same slot and group size, the app
      offers another free table, or "No table at this time" when none is left.

### My bookings (compare with "6-My bookings")
- [ ] The Bookings tab title is "My bookings"; the tab is highlighted.
- [ ] Each card shows `Fri 18 Dec · 19:00`, `4 guests · Table 5`, a status badge
      and, for a confirmed booking, a "Cancel" button on the same row.
- [ ] A confirmed booking with dishes shows `Pre-order: 1 Plov, 2 Achichuk salad`.
- [ ] Newest saved booking is on top.
- [ ] A new booking shows when the tab is opened again, without restarting.
- [ ] With no bookings: "You have no bookings yet." and a working "Book a table"
      button.

### Cancel
- [ ] "Cancel" opens the question "Cancel this booking?" with "Yes, cancel" and
      "No, keep it". Works on web and on Android.
- [ ] "No, keep it", a tap outside, and the Android back button close it and
      change nothing.
- [ ] "Yes, cancel": the badge becomes "Cancelled", the Cancel button and the
      pre-order line disappear.
- [ ] The table is free again: Book a table, same date, time and guests as the
      cancelled booking, "Check availability" shows "✓ Table free at …" (the same
      table is given).
- [ ] The confirmation number of the cancelled booking is not used again: the next
      new booking gets the next higher number.

### Saving
- [ ] Close the app completely and open it again (web: reload the page; Android:
      close Expo Go and reopen): all bookings, their status and the numbering are
      still there.
- [ ] A cancelled booking is still "Cancelled" after the restart.

### Readability for Aziza's parents
- [ ] Body text about 18 px, titles bigger, prices bold.
- [ ] All buttons, including "Cancel" and the two Modal buttons, are at least
      56 px high and easy to tap.
- [ ] The badge and the red messages are easy to read on the cream background.
- [ ] Nothing is cut off on a small phone: My bookings and Booking confirmed
      scroll if needed.

### Specs
- [ ] Phase 4 boxes in `specs/roadmap.md` are ticked and its wording matches the
      code (button "My bookings", late dishes saved without dishes, first number
      `SRK-1001`, in-app Modal).
- [ ] `specs/tech-stack.md` lists the keys `bookings`, `confirmationCounter` and
      `kitchenOrders`, the `async` service functions and `PreOrder.confirmationNumber`.
- [ ] If code and spec disagreed anywhere else, both were fixed and the owner was
      told.

## Not checked in this phase
- Payment, reminders, kitchen screen, changing a booking, suggested other times.
- Cancel rules for past or near bookings; iPhone.
