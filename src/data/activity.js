export const activity = Array.from({ length: 120 }, (_, i) => ({
  id: i + 1,
  title: ["New order received", "Product stock updated", "Customer registered", "Refund requested"][
    i % 4
  ],
  detail: [
    "Order placed from the website",
    "Inventory changed by admin",
    "New customer joined Northstar",
  ][i % 3],
  time: `${i + 1} min ago`,
}));
