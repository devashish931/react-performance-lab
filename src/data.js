export const categories = ["All", "Electronics", "Fashion", "Home", "Beauty", "Sports"];
const names = [
  "Wireless Headphones",
  "Everyday Backpack",
  "Ceramic Desk Lamp",
  "Running Shoes",
  "Skin Care Set",
  "Mechanical Keyboard",
  "Travel Bottle",
  "Linen Shirt",
  "Smart Watch",
  "Yoga Mat",
  "Bluetooth Speaker",
  "Coffee Grinder",
  "Desk Organizer",
  "Sunglasses",
  "Monitor Stand",
  "Waterproof Jacket",
];
const pics = [
  "photo-1505740420928-5e560c06d30e",
  "photo-1553062407-98eeb64c6a62",
  "photo-150 from Unsplash",
];
export const products = Array.from({ length: 2400 }, (_, i) => ({
  id: i + 1,
  name: names[i % names.length] + " " + (Math.floor(i / 16) + 1),
  sku: "NS-" + String(i + 1).padStart(5, "0"),
  category: categories[1 + (i % 5)],
  price: Math.round(12 + Math.random() * 480),
  stock: Math.floor(Math.random() * 180),
  rating: (3 + Math.random() * 2).toFixed(1),
  sales: Math.floor(Math.random() * 900),
  image: `https://picsum.photos/seed/northstar${i}/240/180`,
  status: i % 9 === 0 ? "Draft" : "Active",
  createdAt: new Date(Date.now() - Math.random() * 31536000000).toISOString(),
}));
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
