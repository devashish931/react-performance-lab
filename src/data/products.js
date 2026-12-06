import { categories, names } from "./shared";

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
