// index.js
import express from "express";
import morgan from "morgan";
import config from "./src/config/index.js";
import { testConnection } from "./src/config/db.js";

import postRoutes from "./src/routes/post.routes.js";
import commentRoutes from "./src/routes/comment.routes.js";
import userRoutes from "./src/routes/user.routes.js"; // <-- import user routes

const app = express();
const port = config.port;
const nodeEnv = config.nodeEnv;

if (nodeEnv === "development") app.use(morgan("dev"));
app.use(express.json());

// Dummy products routes
let products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Smartphone", price: 500 },
  { id: 3, name: "Tablet", price: 300 },
];

app.get("/products", (req, res) => res.json(products));
app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});
app.post("/products", (req, res) => {
  const newId = Math.max(...products.map((p) => p.id)) + 1;
  const newProduct = { id: newId, ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});
app.put("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ message: "Product not found" });
  products[idx] = { ...products[idx], ...req.body };
  res.json(products[idx]);
});
app.delete("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ message: "Product not found" });
  products.splice(idx, 1);
  res.status(204).send();
});

// API routes
app.use("/posts", postRoutes);
app.use("/comments", commentRoutes);
app.use("/api/users", userRoutes); // <-- mount user routes

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  testConnection();
});
