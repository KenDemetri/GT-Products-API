import express from 'express';
import {
    getComments,
    getCommentsForPost,
    createCommentForPost
} from '../controller/comment.controller.js';

const router = express.Router();

router.get('/', getComments);
router.get('/posts/:postId/comments', getCommentsForPost);
router.post('/posts/:postId/comments', createCommentForPost);

export default router;