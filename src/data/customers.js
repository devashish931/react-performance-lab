export const customers = Array.from({ length: 650 }, (_, i) => ({
  id: i + 1,
  name:
    [
      "Olivia Rhye",
      "Phoenix Baker",
      "Lana Steiner",
      "Demi Wilkinson",
      "Candice Wu",
      "Natali Craig",
    ][i % 6] +
    " " +
    (i + 1),
  email: `customer${i + 1}@example.com`,
  orders: 1 + (i % 18),
  spent: Math.round(100 + Math.random() * 9000),
  joined: new Date(Date.now() - Math.random() * 63072000000).toISOString(),
}));
