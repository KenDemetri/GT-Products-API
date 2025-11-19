import dotenv from "dotenv";
dotenv.config();

import db from "./db.js";

const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  db,
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  apiVersion: process.env.API_VERSION || 'v1'
};

if (!process.env.JWT_SECRET) {
  console.warn('Warning: JWT_SECRET is not set. Using development default. Set JWT_SECRET in your .env for production.');
}

if (!process.env.CORS_ORIGIN) {
  console.info(`CORS origin not set; defaulting to ${config.corsOrigin}`);
}

export default config;
