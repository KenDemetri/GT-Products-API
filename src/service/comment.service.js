// src/service/comment.service.js
import db from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";

export async function createComment({ post_id, author_id, content }) {
  try {
    const [result] = await db.query(
      "INSERT INTO comments (post_id, author_id, content) VALUES (?, ?, ?)",
      [post_id, author_id, content]
    );
    return await getCommentById(result.insertId);
  } catch (err) {
    throw new ApiError(500, err.message);
  }
}

export async function getCommentById(id) {
  const [rows] = await db.query(
    `SELECT c.id, c.content, c.created_at, 
            u.username AS authorUsername, 
            p.title AS postTitle
     FROM comments c
     JOIN users u ON c.author_id = u.id
     JOIN posts p ON c.post_id = p.id
     WHERE c.id = ?`,
    [id]
  );
  if (rows.length === 0) throw new ApiError(404, "Comment not found");
  return rows[0];
}

export async function getAllComments() {
  const [rows] = await db.query(
    `SELECT c.id, c.content, c.created_at, 
            u.username AS authorUsername, 
            p.title AS postTitle
     FROM comments c
     JOIN users u ON c.author_id = u.id
     JOIN posts p ON c.post_id = p.id`
  );
  return rows;
}

export async function deleteComment(id) {
  const [result] = await db.query("DELETE FROM comments WHERE id = ?", [id]);
  return result.affectedRows > 0;
}
