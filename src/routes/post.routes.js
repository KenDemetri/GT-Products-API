// src/routes/post.routes.js
import express from "express";
import {
  getPosts,
  getPost,
  createNewPost,
  updateExistingPost,
  patchExistingPost,
  deleteExistingPost,
} from "../controller/post.controller.js";

const router = express.Router();

router.get("/", getPosts);
router.get("/:id", getPost);
router.post("/", createNewPost);
router.put("/:id", updateExistingPost);
router.patch("/:id", patchExistingPost);
router.delete("/:id", deleteExistingPost);

export default router;
