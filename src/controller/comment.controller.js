// src/controller/comment.controller.js
import {
  getAllComments,
  getCommentById,
  createComment,
  deleteComment,
} from "../service/comment.service.js";

export const getComments = async (req, res) => {
  try {
    const comments = await getAllComments();
    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving comments", error: error.message });
  }
};

export const getComment = async (req, res) => {
  try {
    const comment = await getCommentById(parseInt(req.params.id));
    if (!comment) return res.status(404).json({ message: "Comment not found" });
    res.json(comment);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving comment", error: error.message });
  }
};

export const createNewComment = async (req, res) => {
  try {
    const { post_id, author_id, content } = req.body;
    if (!post_id || !author_id || !content) {
      return res.status(400).json({ message: "post_id, author_id, and content are required" });
    }

    const newComment = await createComment({ post_id, author_id, content });
    res.status(201).json(newComment);
  } catch (error) {
    res.status(500).json({ message: "Error creating comment", error: error.message });
  }
};

export const deleteExistingComment = async (req, res) => {
  try {
    const deleted = await deleteComment(parseInt(req.params.id));
    if (!deleted) return res.status(404).json({ message: "Comment not found" });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Error deleting comment", error: error.message });
  }
};
