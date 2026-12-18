# Plan — Phase 2: Menu, Dish details and BookingDraftContext

Work on branch `phase-2-menu-and-dish-details`. Do the groups in order; commit
after each group. Keep the code simple enough for a first-year student to read.
Do not start before the owner has approved the three files of this folder.

## 1. Read before coding
1. Read `specs/mission.md`, `specs/tech-stack.md`, `specs/roadmap.md`,
   `requirements.md` and the wireframes "1-Menu" and "2-Dish details" in
   `docs/wireframes/screens1.jpg`.
2. Check the Expo Router docs for dynamic routes (`[id].js`, `useLocalSearchParams`)
   in https://docs.expo.dev/llms.txt.
3. Create the branch `phase-2-menu-and-dish-details`.

## 2. Data and helper
1. `src/data/types.js`: `MenuItem` typedef.
2. `src/data/menu.js`: the 6 dishes and `export const CATEGORIES = ["Plov",
   "Salads", "Drinks"]`.
3. `src/utils/format-price.js`: `formatPrice(65000)` returns `"65 000 UZS"`.
4. Commit: "Add menu data and price format".

## 3. BookingDraftContext
1. `src/context/booking-draft-context.js`: `createContext`, a
   `BookingDraftProvider` with `useState([])` for `dishes`, `addDish`, and the
   hook `useBookingDraft()`.
2. Wrap the `Stack` in `src/app/_layout.js` with `BookingDraftProvider`.
3. Commit: "Add BookingDraftContext".

## 4. Shared components
1. `src/components/stepper.js`: props `value`, `onChange`, `min`; two big
   buttons (- and +) and the number between them; `-` does nothing at `min`.
2. `src/components/dish-row.js`: props `dish`, `onPress`; photo placeholder,
   name, description, price.
3. Commit: "Add Stepper and DishRow".

## 5. Menu screen
1. Replace `src/app/(tabs)/menu.js`: `useState` for the selected category,
   three category buttons, a `FlatList` (or `ScrollView`) of `DishRow` filtered
   by category.
2. Tapping a row: `router.push("/dish/" + dish.id)`.
3. Commit: "Add Menu screen".

## 6. Dish details screen
1. `src/app/dish/[id].js`: read `id`, find the dish in `menu.js`; show photo
   placeholder, "Name — price", "Ready in about N minutes", `Stepper` (portion,
   starts at 1, min 1) and `BigButton` "Add to pre-order".
2. The button calls `addDish(dish, portion)` and shows "Added to pre-order".
3. Register the screen in `src/app/_layout.js` (`title` is set from the dish
   name; back arrow is the default header one).
4. Commit: "Add Dish details screen".

## 7. Check and finish
1. Run `npx expo lint` and fix every error.
2. Run the app (`npx expo start`, press `w`, then Expo Go on Android) and go
   through every item in `validation.md`.
3. Tick the Phase 2 boxes in `specs/roadmap.md`.
4. Add `src/utils/` to "Project folders" in `specs/tech-stack.md`.
5. If code and a spec disagree, tell the owner and fix both.
6. Tell the owner how to see the change: Menu tab, category buttons, tap a dish,
   `+`, "Add to pre-order".

## Note
Phase 2 has no screen that shows the draft list, so "the dish is in the draft"
is checked with the message on screen and, for the developer, a temporary
`console.log(dishes)` that must be removed before the final commit.
