// src/service/post.service.js
import pool from "../config/db.js";

export const getAllPosts = async () => {
  const [posts] = await pool.query("SELECT * FROM posts");
  return posts;
};

export const getPostById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM posts WHERE id = ?", [id]);
  return rows[0] || null;
};

export const createPost = async ({ title, content }) => {
  const [result] = await pool.query(
    "INSERT INTO posts (title, content) VALUES (?, ?)",
    [title, content]
  );
  return getPostById(result.insertId);
};

export const updatePost = async (id, { title, content }) => {
  const [result] = await pool.query(
    "UPDATE posts SET title = ?, content = ? WHERE id = ?",
    [title, content, id]
  );
  return result.affectedRows > 0 ? getPostById(id) : null;
};

export const partiallyUpdatePost = async (id, updates) => {
  const fields = Object.keys(updates);
  const values = Object.values(updates);

  if (fields.length === 0) return getPostById(id);

  const setClause = fields.map((f) => `${f} = ?`).join(", ");
  const [result] = await pool.query(
    `UPDATE posts SET ${setClause} WHERE id = ?`,
    [...values, id]
  );

  return result.affectedRows > 0 ? getPostById(id) : null;
};

export const deletePost = async (id) => {
  const [result] = await pool.query("DELETE FROM posts WHERE id = ?", [id]);
  return result.affectedRows > 0;
};
