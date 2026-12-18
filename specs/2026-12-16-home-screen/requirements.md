# Requirements — Phase 1: Home screen

Roadmap: `specs/roadmap.md`, Phase 1. Branch: `phase-1-home-screen`.

## Goal
Clean the Expo template, switch the project to JavaScript, and give the guest a
working tab bar and the Home screen from the wireframe. After this phase the app
starts, looks like Silk Road Kitchen, and you can move between Home, Menu and
Bookings.

## Context
- Mission (`specs/mission.md`): guests browse the menu, book a table and
  pre-order. Aziza's parents must be able to use the app: big buttons, big text.
- Tech stack (`specs/tech-stack.md`): JavaScript (JSX) with JSDoc, Expo Router,
  `StyleSheet`, no TypeScript, no new library.
- Design: Home screen on the left of `docs/wireframes/screens1.jpg`; the flow
  Home -> "Book a table" is in `docs/wireframes/user-flow.jpg`. The bottom bar in
  the wireframes shows three tabs: Home, Menu, Bookings.
- The template today: `.tsx` files, `NativeTabs`, tabs Home and Explore, light
  and dark themes, demo images and components.

## In scope
1. Remove the example code of the template with `npm run reset-project`
   (delete, do not keep `example/`).
2. Convert the project to JavaScript: all `.ts`/`.tsx` become `.js`/`.jsx`;
   remove `tsconfig.json`; keep the `@/` import shortcut with `jsconfig.json`.
3. Tab bar with three tabs, text labels only: **Home**, **Menu**, **Bookings**.
   Built with Expo Router `Tabs` (JavaScript tabs), brand colours, big labels.
4. Home screen as in the wireframe: restaurant name, photo, "Open daily
   11:00-23:00", a "Book a table" button and a "View menu" button.
5. Placeholder screens so every button and tab leads somewhere:
   - Menu tab: title "Menu" and the text "Coming in Phase 2".
   - Bookings tab: title "My bookings" and the text "Coming in Phase 7".
   - "Book a table" opens a placeholder screen titled "Book a table", with a back
     arrow and the text "Coming in Phase 4".
6. Brand theme in `src/constants/theme.js` (colours and sizes from
   `specs/tech-stack.md`).
7. Restaurant constants (name, opening hours) in `src/data/restaurant.js`.

## Decisions (from the questions asked)
- Template code is deleted, not kept in `example/` (git history keeps it).
- Tab bar uses Expo Router `Tabs` with **text labels only**; no icon library.
- Home photo is a **placeholder block** (terracotta box with the restaurant
  name) of the final photo size. The real photo comes later as a one-line change.
- Menu and Bookings are placeholder screens; "View menu" opens the Menu tab;
  "Book a table" opens the placeholder Book screen.
- The app is **always light**: `userInterfaceStyle` is `light` in `app.json`;
  no dark theme.
- Name and opening hours live in `src/data/restaurant.js`; the Home screen reads
  them from there.
- Tab label is "Bookings"; the title of that screen is "My bookings".
- No test library; checks are lint plus a manual checklist (`validation.md`).

## Design rules for this phase
- Body text 18 px, titles 24 px or more, every button at least 56 px high.
- Colours: terracotta `#B5432B`, cream `#FFF6E5`, dark brown `#3B2416`, gold
  `#D9A441`.
- Active tab is clearly different from inactive tabs (colour and bold text).
- Screens must not be cut off on a small phone; the Home screen may scroll.

## Out of scope
- Real Menu, Book a table and My bookings content (Phases 2, 4, 7).
- Real restaurant photo, tab icons, dark mode, address and phone number.
- Booking data, context and AsyncStorage.

## Risks and open items
- **Lint:** `package.json` has the script `expo lint` but no `eslint` package.
  `npx expo lint` may ask to install `eslint` and `eslint-config-expo`. These are
  not in `specs/tech-stack.md`, so ask the owner before installing.
- **Removed packages:** after the conversion, `typescript` and `@types/react`
  are not needed. List them and get approval before removing them from
  `package.json`.
- **app.json:** it may contain TypeScript-only settings (for example
  `typedRoutes`); remove them if present.
- **iPhone:** Phase 1 is checked on web and Android only. Check on iPhone before
  the first release.
