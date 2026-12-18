// Price of one dish row: price x quantity.
export function orderItemSubtotal(item) {
  return item.menuItem.priceUZS * item.quantity;
}

// Total of all dish rows.
export function preOrderTotal(dishes) {
  return dishes.reduce((sum, item) => sum + orderItemSubtotal(item), 0);
}

// "1 Plov, 2 Achichuk salad"
export function formatDishes(items) {
  return items.map((item) => item.quantity + " " + item.menuItem.name).join(", ");
}
