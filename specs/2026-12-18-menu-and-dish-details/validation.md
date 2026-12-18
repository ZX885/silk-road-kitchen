# Validation — Phase 2: Menu, Dish details and BookingDraftContext

Phase 2 can be merged into `main` when every box below is ticked. Checks are
lint and a manual checklist.

## Automatic checks
- [ ] `npx expo lint` passes with no errors.
- [ ] `npx expo start` starts without red errors in the terminal.
- [ ] No new library in `package.json`.
- [ ] No `console.log` left in the code.

## Where to look
Run `npx expo start`. Check on the **web browser** (press `w`) and on an
**Android phone** with Expo Go. Open the **Menu** tab.

## Manual checklist

### Menu screen (compare with "1-Menu" in `docs/wireframes/screens1.jpg`)
- [ ] Three buttons at the top: Plov, Salads, Drinks; "Plov" is selected first.
- [ ] Plov shows Plov and Samsa; Salads shows Achichuk salad and Fresh salad;
      Drinks shows Green tea and Compot.
- [ ] The selected category button is clearly different from the others.
- [ ] Each row has a photo placeholder, name, description and a bold price like
      `65 000 UZS` (space between thousands).
- [ ] Tapping a row opens Dish details for that dish.

### Dish details (compare with "2-Dish details")
- [ ] Back arrow returns to the Menu, with the same category still selected
      or Plov selected (either is fine).
- [ ] Shows the dish name, price, photo placeholder and "Ready in about N
      minutes" with N from the data (Plov: 60).
- [ ] Portion starts at 1; `+` increases it; `-` decreases it but never below 1.
- [ ] "Add to pre-order" shows "Added to pre-order" and the guest stays on the
      screen.
- [ ] Adding Plov twice (portion 1, then portion 2) gives one Plov entry with
      quantity 3 in the draft (check with a temporary `console.log(dishes)`,
      then remove it).
- [ ] Adding two different dishes gives two entries in the draft.

### Readability for Aziza's parents
- [ ] Body text about 18 px, titles bigger, prices bold.
- [ ] Category buttons, `-`, `+` and "Add to pre-order" are at least 56 px high
      and easy to tap.
- [ ] Brand colours only; the screens are not cut off on a small phone (the
      menu list scrolls).

### Specs
- [ ] Phase 2 boxes in `specs/roadmap.md` are ticked.
- [ ] `src/utils/` is listed in `specs/tech-stack.md`.
- [ ] If code and spec disagreed anywhere, both were fixed and the owner was told.

## Not checked in this phase
- Pre-order screen, booking and My bookings (Phases 3-4).
- Saving the draft (it is lost when the app closes) and iPhone.
