export const orders = Array.from({ length: 900 }, (_, i) => ({
  id: "ORD-" + (84000 + i),
  customer: [
    "Olivia Rhye",
    "Phoenix Baker",
    "Lana Steiner",
    "Demi Wilkinson",
    "Candice Wu",
    "Natali Craig",
  ][i % 6],
  email: `customer${i}@example.com`,
  date: new Date(Date.now() - Math.random() * 1209600000).toISOString(),
  amount: Math.round(30 + Math.random() * 900),
  status: ["Paid", "Pending", "Refunded", "Cancelled"][i % 4],
  items: 1 + (i % 5),
}));
