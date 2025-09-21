// src/routes/comment.routes.js
import { Router } from "express";
import {
  getComments,
  getComment,
  createNewComment,
  deleteExistingComment,
} from "../controller/comment.controller.js";

const router = Router();

router.get("/", getComments);
router.get("/:id", getComment);
router.post("/", createNewComment);
router.delete("/:id", deleteExistingComment);

export default router;
