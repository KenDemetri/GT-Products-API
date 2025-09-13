// testEnv.js
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Force dotenv to load from root
dotenv.config({ path: join(__dirname, ".env") });

// Debug: log all env keys
console.log("Loaded ENV keys:", Object.keys(process.env).filter(k => k.startsWith("DB_") || k === "PORT" || k === "NODE_ENV"));

console.log("DB_HOST:", process.env.DB_HOST);
console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD:", process.env.DB_PASSWORD);
console.log("DB_DATABASE:", process.env.DB_DATABASE);
console.log("DB_PORT:", process.env.DB_PORT);
