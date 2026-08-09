import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";

dotenv.config();

await connectDB();

const products = [
  {
    id: "p001",
    name: "Core Flex Leggings",
    category: "Women / Leggings",
    price: 49.99,
    rating: 4.5,
    image: "",
    badge: "New",
  },
  {
    id: "p002",
    name: "Performance Tee",
    category: "Men / Tops",
    price: 29.99,
    rating: 4,
    image: "",
    badge: "",
  },
  {
    id: "p003",
    name: "Training Shorts",
    category: "Men / Shorts",
    price: 34.99,
    rating: 3.5,
    image: "",
    badge: "Sale",
  },
  {
    id: "p004",
    name: "Seamless Sports Bra",
    category: "Women / Bras",
    price: 39.99,
    rating: 5,
    image: "",
    badge: "New",
  },
  {
    id: "p005",
    name: "Everyday Joggers",
    category: "Men / Bottoms",
    price: 54.99,
    rating: 4.2,
    image: "",
    badge: "",
  },
  {
    id: "p006",
    name: "Racerback Tank",
    category: "Women / Tops",
    price: 24.99,
    rating: 4.8,
    image: "",
    badge: "Sale",
  },
  {
    id: "p007",
    name: "Compression Hoodie",
    category: "Men / Outerwear",
    price: 64.99,
    rating: 4.1,
    image: "",
    badge: "",
  },
  {
    id: "p008",
    name: "High-Waist Bike Shorts",
    category: "Women / Shorts",
    price: 32.99,
    rating: 4.6,
    image: "",
    badge: "New",
  },
];

try {
  await Product.deleteMany();
  await Product.insertMany(products);

  console.log("✅ Products inserted successfully!");
  process.exit();
} catch (err) {
  console.error(err);
  process.exit(1);
}