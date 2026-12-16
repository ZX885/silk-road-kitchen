# Mission

## Why
Silk Road Kitchen loses money every busy evening: some guests book and do not
come, and others wait too long for dishes that take an hour to cook.
The app gives every booking a confirmation number, lets guests cancel in two
taps so the table is freed, and collects each guest's dishes in advance so the
kitchen can start cooking on time.

## What the app does
A mobile app where guests browse the menu, book a table, and pre-order their
dishes so the food is ready when they arrive.

## Who it serves
- **Guests** — families and friends of Tashkent who want to see the menu with
  photos and prices, pick a time, and know for sure that their table is booked.
- **Older / non-technical guests** (Aziza's parents) — need big buttons, big
  text, few steps and clear prices in UZS. This is a design rule for every screen.
- **Kitchen staff (Malika, head chef)** — need every pre-order to list each dish
  and its quantity, sent at least 2 hours before the booking. In the first
  version the kitchen is simulated: the app builds the pre-order and a
  `sendPreOrder` step records it; there is no kitchen screen yet.
- **Manager (Aziza)** — wants a simple app that works on both Android and iPhone.
- **Owner (Dilshod)** — wants fewer empty tables and more pre-orders. He has no
  admin screen in the first version; he judges the app by the goals below.

## Scope of the first version (MVP)
- Browse the menu with photos and prices in UZS, grouped by category
- Dish details with preparation time and a portion selector
- Book a table: date, time, number of guests, name, phone
- Check availability; if there is no table, suggest other times
- Pre-order dishes (optional) with a total in UZS; dishes must be ordered at
  least 2 hours before the booking
- Confirm the booking and show a confirmation number (for example SRK-1042)
- My bookings (tab label "Bookings"): see saved bookings and their status, and cancel a booking

## Not in the first version
- Online payment
- Backend server, database, user accounts and login
- A kitchen screen or admin screen (the kitchen is simulated)
- Push notifications and booking reminders
- Reviews and loyalty points
- Changing the date or time of an existing booking (guest cancels and books again)

## What success looks like
Three months after launch, Dilshod sees both of these:
- **No-shows drop by half** compared to the level measured at launch.
- **At least 60% of Friday and Saturday bookings include a pre-order** with at
  least one dish.
