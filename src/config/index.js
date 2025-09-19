import dotenv from "dotenv";
dotenv.config();

import db from "./db.js";

const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  db
};

export default config;
