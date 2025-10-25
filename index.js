import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import morgan from "morgan";
import config from "./src/config/index.js";
import { testConnection } from "./src/config/db.js";

import postRoutes from "./src/routes/post.routes.js";
import photoRoutes from "./src/routes/photo.routes.js";
import commentRoutes from "./src/routes/comment.routes.js";
import userRoutes from "./src/routes/user.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import { errorHandler } from './src/middlewares/errorHandler.middleware.js';

const app = express();
const port = config.port;
const nodeEnv = config.nodeEnv;

if (nodeEnv === "development") app.use(morgan("dev"));
app.use(express.json());

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

let products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Smartphone", price: 500 },
  { id: 3, name: "Tablet", price: 300 },
];

app.get("/api/products", (req, res) => res.json(products));
app.get("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});
app.post("/api/products", (req, res) => {
  const newId = Math.max(...products.map((p) => p.id)) + 1;
  const newProduct = { id: newId, ...req.body };
  products.push(newProduct);
  res.status(201).json(newProduct);
});
app.put("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ message: "Product not found" });
  products[idx] = { ...products[idx], ...req.body };
  res.json(products[idx]);
});
app.delete("/api/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ message: "Product not found" });
  products.splice(idx, 1);
  res.status(204).send();
});

app.use("/api/posts", postRoutes);
app.use('/api/photos', photoRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/users", userRoutes);

// Centralized error handler (last middleware)
app.use(errorHandler);

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  testConnection();
});
