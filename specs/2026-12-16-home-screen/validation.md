# Validation — Phase 1: Home screen

Phase 1 can be merged into `main` when every box below is ticked. There is no
test library; checks are lint and a manual checklist.

## Automatic checks
- [ ] `npx expo lint` passes with no errors.
- [ ] No `.ts` or `.tsx` file exists in the project outside `node_modules`.
- [ ] No `tsconfig.json`; `jsconfig.json` exists and `@/` imports work.
- [ ] `npx expo start` starts without red errors in the terminal.

## Where to look
Run `npx expo start`. Check on the **web browser** (press `w`) and on an
**Android phone** with Expo Go (scan the QR code).

## Manual checklist

### Template cleanup
- [ ] No Expo example text, logos or "Explore" tab is visible anywhere.
- [ ] `example/` does not exist.

### Tab bar
- [ ] There are exactly three tabs, in this order: Home, Menu, Bookings.
- [ ] Tabs have text labels only (no icons) and the labels are easy to read.
- [ ] The active tab is clearly different from the others.
- [ ] Tapping each tab shows its screen: Home, "Menu - Coming in Phase 2",
      "My bookings - Coming in Phase 7".
- [ ] "Book a table" is **not** a fourth tab.

### Home screen (compare with `docs/wireframes/screens1.jpg`)
- [ ] Order from top to bottom: restaurant name "Silk Road Kitchen", photo
      placeholder, "Open daily 11:00-23:00", "Book a table", "View menu".
- [ ] The name and opening hours come from `src/data/restaurant.js` (change a
      value there and see it change on screen, then undo).
- [ ] "View menu" opens the Menu tab.
- [ ] "Book a table" opens the placeholder "Book a table" screen, and the back
      arrow returns to Home.

### Readability for Aziza's parents
- [ ] Body text is about 18 px and titles are bigger.
- [ ] Both Home buttons are at least 56 px high and easy to tap with a thumb.
- [ ] Colours are the brand colours: cream background, brown text, terracotta
      buttons.
- [ ] The Home screen is not cut off on a small phone (it scrolls if needed).
- [ ] The app stays light when the phone is in dark mode.

### Specs
- [ ] The Phase 1 boxes in `specs/roadmap.md` are ticked.
- [ ] No library was added that is missing from `specs/tech-stack.md`
      (check `package.json` against the owner's approvals).
- [ ] If code and spec disagreed anywhere, both were fixed and the owner was told.

## Not checked in this phase
- iPhone (check before the first release).
- Real Menu, booking and My bookings content.
