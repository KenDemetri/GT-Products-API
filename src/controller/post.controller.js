// src/controller/post.controller.js
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  partiallyUpdatePost,
  deletePost,
} from "../service/post.service.js";

export const getPosts = async (req, res) => {
  try {
    res.json(await getAllPosts());
  } catch (error) {
    res.status(500).json({ message: "Error retrieving posts", error: error.message });
  }
};

export const getPost = async (req, res) => {
  try {
    const post = await getPostById(parseInt(req.params.id));
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving post", error: error.message });
  }
};

export const createNewPost = async (req, res) => {
  try {
    const newPost = await createPost(req.body);
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ message: "Error creating post", error: error.message });
  }
};

export const updateExistingPost = async (req, res) => {
  try {
    const updated = await updatePost(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ message: "Post not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating post", error: error.message });
  }
};

export const patchExistingPost = async (req, res) => {
  try {
    const patched = await partiallyUpdatePost(parseInt(req.params.id), req.body);
    if (!patched) return res.status(404).json({ message: "Post not found" });
    res.json(patched);
  } catch (error) {
    res.status(500).json({ message: "Error patching post", error: error.message });
  }
};

export const deleteExistingPost = async (req, res) => {
  try {
    const deleted = await deletePost(parseInt(req.params.id));
    if (!deleted) return res.status(404).json({ message: "Post not found" });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Error deleting post", error: error.message });
  }
};
