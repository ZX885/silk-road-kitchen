// formatPrice(65000) returns "65 000 UZS".
export function formatPrice(number) {
  const digits = String(Math.round(number));
  // Put a space before every group of 3 digits (counting from the right).
  const withSpaces = digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return withSpaces + " UZS";
}
