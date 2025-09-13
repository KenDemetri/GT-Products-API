// src/service/comment.service.js
import pool from "../config/db.js";

export const getAllComments = async () => {
  const [comments] = await pool.query("SELECT * FROM comments");
  return comments;
};

export const getCommentById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM comments WHERE id = ?", [id]);
  return rows[0] || null;
};

export const createComment = async ({ post_id, content }) => {
  const [result] = await pool.query(
    "INSERT INTO comments (post_id, content) VALUES (?, ?)",
    [post_id, content]
  );
  return getCommentById(result.insertId);
};

export const deleteComment = async (id) => {
  const [result] = await pool.query("DELETE FROM comments WHERE id = ?", [id]);
  return result.affectedRows > 0;
};
