import db from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import config from '../../src/config/index.js';

export async function registerUser(userData) {
  const { username, email, password } = userData;
  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const [result] = await db.query(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashedPassword]
    );
    return await getUserById(result.insertId);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      throw new ApiError(409, 'Username or email already exists.');
    }
    throw err;
  }
}
export async function getUserById(id) {
  const [rows] = await db.query('SELECT id, username, email, createdAt FROM users WHERE id = ?', [id]);
  if (rows.length === 0) {
    throw new ApiError(404, 'User not found.');
  }
  return rows[0];
}
export async function getAllUsers() {
  const [rows] = await db.query('SELECT id, username, email, createdAt FROM users');
  return rows;
}

export async function loginUser(loginData) {
  const { email, password } = loginData;

  const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
  if (rows.length === 0) {
    throw new ApiError(401, 'Invalid credentials');
  }
  const user = rows[0];

  const isPasswordMatch = await bcrypt.compare(password, user.password);
  if (!isPasswordMatch) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const payload = { id: user.id, username: user.username, email: user.email };
  const secret = config.jwtSecret;
  if (!secret) throw new ApiError(500, 'JWT secret is not configured.');
  const token = jwt.sign(payload, secret, { expiresIn: '1h' });
  return token;
}
