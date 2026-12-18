// Types of the app, written as JSDoc comments (the project has no TypeScript).

/**
 * One dish of the menu.
 * @typedef {Object} MenuItem
 * @property {number} id
 * @property {string} name
 * @property {"Plov" | "Salads" | "Drinks"} category
 * @property {string} description - short text, for example "Beef, rice, carrot"
 * @property {number} priceUZS - price in UZS, for example 65000
 * @property {number} prepMinutes - minutes the kitchen needs to cook it
 * @property {*} image - null for now (the app shows a placeholder block)
 */

/**
 * One table of the restaurant.
 * @typedef {Object} Table
 * @property {number} number - 1 to 6
 * @property {number} seats
 */

/**
 * The guest who books.
 * @typedef {Object} Customer
 * @property {string} name
 * @property {string} phone
 */

/**
 * A table booking.
 * @typedef {Object} Booking
 * @property {string} date - for example "2026-12-18"
 * @property {string} time - for example "19:00"
 * @property {number} guests
 * @property {"requested" | "confirmed" | "cancelled"} status
 * @property {string} confirmationNumber - for example "SRK-1001"
 * @property {number} tableNumber
 * @property {Customer} customer
 * @property {PreOrder | null} preOrder - null when no dishes were ordered
 */

/**
 * One dish of a pre-order.
 * @typedef {Object} OrderItem
 * @property {MenuItem} menuItem
 * @property {number} quantity
 */

/**
 * The dishes ordered together with a booking.
 * @typedef {Object} PreOrder
 * @property {string} placedAt
 * @property {OrderItem[]} items
 * @property {string} confirmationNumber - the booking this order belongs to
 */

export {};
