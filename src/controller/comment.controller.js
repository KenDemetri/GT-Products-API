import {
    getAllComments,
    getCommentsByPostId,
    createComment
} from '../service/comment.service.js';

export function getComments(req, res) {
    res.json(getAllComments());
}

export function getCommentsForPost(req, res) {
    const postId = parseInt(req.params.postId);
    res.json(getCommentsByPostId(postId));
}

export function createCommentForPost(req, res) {
    const postId = parseInt(req.params.postId);
    const newComment = createComment(postId, req.body);
    res.status(201).json(newComment);
}