import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import morgan from "morgan";
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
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

// Security and middleware
app.use(helmet());
app.use(express.json());
if (nodeEnv === "development") app.use(morgan("dev"));

// CORS - allow specific origin from config
app.use(cors({ origin: config.corsOrigin }));

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// Rate limiting
const globalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }); // 100 requests / 15 minutes
app.use(globalLimiter);

// Stricter limiter for auth routes
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 }); // 10 requests / 15 minutes

// Swagger setup
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'GT Products API',
      version: config.apiVersion,
      description: 'API documentation for GT-Products-API'
    },
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    servers: [
      { url: `http://localhost:${port}/api/${config.apiVersion}` }
    ]
  },
  apis: ['./src/routes/*.js', './src/controller/*.js']
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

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

const API_PREFIX = `/api/${config.apiVersion}`;
app.use(`${API_PREFIX}/posts`, postRoutes);
app.use(`${API_PREFIX}/photos`, photoRoutes);
app.use(`${API_PREFIX}/auth`, authLimiter, authRoutes); // apply auth limiter specifically
app.use(`${API_PREFIX}/comments`, commentRoutes);
app.use(`${API_PREFIX}/users`, userRoutes);

// Centralized error handler (last middleware)
app.use(errorHandler);

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📚 Swagger UI available at http://localhost:${port}/api-docs`);
  testConnection();
});
