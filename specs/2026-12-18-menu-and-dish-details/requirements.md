# Requirements — Phase 2: Menu, Dish details and BookingDraftContext

Roadmap: `specs/roadmap.md`, Phase 2. Branch: `phase-2-menu-and-dish-details`.

## Goal
The guest can browse the menu by category, open a dish, choose a portion and add
it to a pre-order. The chosen dishes are kept in `BookingDraftContext` so that
Phase 3 (Pre-order screen) can show them.

## Context
- Wireframes: "1-Menu" and "2-Dish details" in `docs/wireframes/screens1.jpg`.
- Data model: `MenuItem` in `specs/tech-stack.md`.
- Phase 1 gave us the tab bar (Menu tab is a placeholder), `theme.js`,
  `BigButton` and the root `Stack` in `src/app/_layout.js`.

## In scope
1. `src/data/types.js`: JSDoc `@typedef` for `MenuItem` (`id`, `name`,
   `category`, `description`, `priceUZS`, `prepMinutes`, `image`).
2. `src/data/menu.js`: 6 mock dishes, 2 per category:
   - Plov: **Plov** (65 000, 60 min), **Samsa** (12 000, 40 min)
   - Salads: **Achichuk salad** (25 000, 10 min), **Fresh salad** (30 000, 10 min)
   - Drinks: **Green tea** (10 000, 5 min), **Compot** (15 000, 5 min)
   `image` is `null` for now (see decisions).
3. Menu tab screen (replaces the placeholder): three category buttons (Plov,
   Salads, Drinks); the selected one is highlighted; the list shows only the
   dishes of that category. "Plov" is selected when the screen opens.
4. Each row: photo placeholder, name, description, price in bold. Tapping a row
   opens Dish details.
5. Dish details screen `src/app/dish/[id].js`: back arrow, photo placeholder,
   "Name — price", "Ready in about N minutes" (from `prepMinutes`), portion
   selector `- 1 +` (minimum 1), "Add to pre-order" button.
6. `src/context/booking-draft-context.js`: `BookingDraftContext` provider and a
   `useBookingDraft()` hook. State: `dishes`, a list of `{ menuItem, quantity }`.
   Function `addDish(menuItem, quantity)`: if the dish is already in the list
   its quantity grows, otherwise a new entry is added. The provider wraps the
   app in `src/app/_layout.js`.
7. `formatPrice(number)` in `src/utils/format-price.js`: `65000` becomes
   `65 000 UZS`.
8. Small shared components: `src/components/dish-row.js` and
   `src/components/stepper.js` (the `- 1 +` control, reused in Phase 3).

## Decisions (from the questions asked)
- Photos are **placeholder blocks** (terracotta box with the dish name), like
  the Home photo. Real photos later, by filling the `image` field.
- **6 mock dishes**, 2 per category.
- After "Add to pre-order" the guest **stays on the screen** and sees the short
  message "Added to pre-order"; the back arrow returns to the Menu.
- The Dish details route is outside the tabs (root `Stack`), so the tab bar is
  hidden there and the back arrow comes from the header.

## Design rules for this phase
- Body text 18 px, titles 24 px or more, prices bold, every button and stepper
  button at least 56 px high/wide.
- Brand colours from `src/constants/theme.js`; no new colours (the "Added" message
  uses the existing brown or gold).
- Prices always as `65 000 UZS`.

## Out of scope
- Pre-order screen, totals, the 2-hour rule, tables and booking (Phase 3).
- Saving anything to AsyncStorage (Phase 4); the draft is lost when the app closes.
- Real photos, search, dish removal from the draft, a cart badge on the tab bar.

## Risks and open items
- **Samsa category:** categories are only Plov, Salads, Drinks
  (`specs/tech-stack.md`), so Samsa is placed in "Plov" (read it as "Main
  dishes"). Tell the owner if a fourth category is wanted.
- **Folder list:** `src/utils/` is new; add it to "Project folders" in
  `specs/tech-stack.md` (done in the plan, step 9).
- No new library is needed.
