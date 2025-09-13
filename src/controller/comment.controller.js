// src/controller/comment.controller.js
import {
  getAllComments,
  getCommentById,
  createComment,
  deleteComment,
} from "../service/comment.service.js";

export const getComments = async (req, res) => {
  try {
    res.json(await getAllComments());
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
    const newComment = await createComment(req.body);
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
