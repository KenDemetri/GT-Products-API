// src/routes/comment.routes.js
import express from "express";
import {
  getComments,
  getComment,
  createNewComment,
  deleteExistingComment,
} from "../controller/comment.controller.js";

const router = express.Router();

router.get("/", getComments);
router.get("/:id", getComment);
router.post("/", createNewComment);
router.delete("/:id", deleteExistingComment);

export default router;
