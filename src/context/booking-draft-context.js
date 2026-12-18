import { createContext, useContext, useState } from "react";

// BookingDraftContext keeps the dishes the guest chose while moving
// between screens. It is lost when the app closes (saving is Phase 4).
const BookingDraftContext = createContext(null);

export function BookingDraftProvider({ children }) {
  // dishes is a list of { menuItem, quantity }
  const [dishes, setDishes] = useState([]);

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
    <BookingDraftContext.Provider value={{ dishes, addDish }}>
      {children}
    </BookingDraftContext.Provider>
  );
}

export function useBookingDraft() {
  return useContext(BookingDraftContext);
}
