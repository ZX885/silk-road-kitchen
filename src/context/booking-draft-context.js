import { createContext, useContext, useState } from "react";

// BookingDraftContext keeps the slot, the customer and the dishes the guest
// chose while moving between screens. It is lost when the app closes (saving is Phase 4).
const BookingDraftContext = createContext(null);

export function BookingDraftProvider({ children }) {
  // dishes is a list of { menuItem, quantity }
  const [dishes, setDishes] = useState([]);
  // slot is { date, time, guests, tableNumber } or null
  const [slot, setSlot] = useState(null);
  // customer is { name, phone } or null
  const [customer, setCustomer] = useState(null);

  // Save the chosen slot and the customer.
  function chooseSlot(newSlot, newCustomer) {
    setSlot(newSlot);
    setCustomer(newCustomer);
  }

  // Forget the slot, the customer and the dishes (after the booking is saved).
  function clearDraft() {
    setSlot(null);
    setCustomer(null);
    setDishes([]);
  }

  // Set the quantity of a dish. Quantity 0 removes the dish.
  function setQuantity(menuItemId, quantity) {
    setDishes((oldDishes) => {
      if (quantity <= 0) {
        return oldDishes.filter((d) => d.menuItem.id !== menuItemId);
      }
      return oldDishes.map((d) => (d.menuItem.id === menuItemId ? { ...d, quantity } : d));
    });
  }

  // Add a dish. If it is already in the list, its quantity grows.
  function addDish(menuItem, quantity) {
    setDishes((oldDishes) => {
      const found = oldDishes.some((d) => d.menuItem.id === menuItem.id);
      if (found) {
        return oldDishes.map((d) =>
          d.menuItem.id === menuItem.id ? { ...d, quantity: d.quantity + quantity } : d
        );
      }
      return [...oldDishes, { menuItem, quantity }];
    });
  }

  return (
    <BookingDraftContext.Provider value={{ dishes, addDish, slot, customer, chooseSlot, setQuantity, clearDraft }}>
      {children}
    </BookingDraftContext.Provider>
  );
}

export function useBookingDraft() {
  return useContext(BookingDraftContext);
}
