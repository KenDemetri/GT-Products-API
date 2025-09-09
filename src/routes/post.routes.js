import express from 'express';
import {
    getPosts,
    getPost,
    createNewPost,
    updateExistingPost,
    deleteExistingPost,
    patchExistingPost
} from '../controller/post.controller.js';

const router = express.Router();

router.get('/', getPosts);
router.get('/:id', getPost);
router.post('/', createNewPost);
router.put('/:id', updateExistingPost);
router.delete('/:id', deleteExistingPost);
router.patch('/:id', patchExistingPost); // PATCH endpoint

export default router;