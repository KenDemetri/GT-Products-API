import {
    getAllPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost,
    patchPost
} from '../service/post.service.js';

export function getPosts(req, res) {
    res.json(getAllPosts());
}

export function getPost(req, res) {
    const id = parseInt(req.params.id);
    const post = getPostById(id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.json(post);
}

export function createNewPost(req, res) {
    const newPost = createPost(req.body);
    res.status(201).json(newPost);
}

export function updateExistingPost(req, res) {
    const id = parseInt(req.params.id);
    const updated = updatePost(id, req.body);
    if (!updated) return res.status(404).json({ message: "Post not found" });
    res.json(updated);
}

export function deleteExistingPost(req, res) {
    const id = parseInt(req.params.id);
    const deleted = deletePost(id);
    if (!deleted) return res.status(404).json({ message: "Post not found" });
    res.status(204).send();
}

// PATCH controller
export function patchExistingPost(req, res) {
    const id = parseInt(req.params.id);
    const patched = patchPost(id, req.body);
    if (!patched) return res.status(404).json({ message: "Post not found" });
    res.json(patched);
}