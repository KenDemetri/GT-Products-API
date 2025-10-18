import dotenv from "dotenv";
dotenv.config();

import db from "./db.js";

const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  db,
  jwtSecret: process.env.JWT_SECRET || 'dev-secret'
};

if (!process.env.JWT_SECRET) {
  console.warn('Warning: JWT_SECRET is not set. Using development default. Set JWT_SECRET in your .env for production.');
}

export default config;
