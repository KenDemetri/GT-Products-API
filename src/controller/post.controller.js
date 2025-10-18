import * as postService from '../service/post.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export const createPost = asyncHandler(async (req, res) => {
    const authorId = req.user && req.user.id;
    const post = await postService.createPost(req.body, authorId);
    res.status(201).json(new ApiResponse(true, 'Post created successfully', post));
});

export const getAllPosts = asyncHandler(async (req, res) => {
    const posts = await postService.getAllPosts();
    res.status(200).json(new ApiResponse(true, 'Posts fetched successfully', posts));
});

export const getPostById = asyncHandler(async (req, res) => {
    const post = await postService.getPostById(req.params.id);
    res.status(200).json(new ApiResponse(true, 'Post fetched successfully', post));
});

export const updatePost = asyncHandler(async (req, res) => {
    const postId = parseInt(req.params.id, 10);
    const postData = req.body;
    const userId = req.user.id;

    const updatedPost = await postService.updatePost(postId, postData, userId);
    res.status(200).json(new ApiResponse(true, 'Post updated successfully', updatedPost));
});

export const deletePost = asyncHandler(async (req, res) => {
    const postId = parseInt(req.params.id, 10);
    const userId = req.user.id;

    await postService.deletePost(postId, userId);
    res.status(200).json(new ApiResponse(true, 'Post deleted successfully', null));
});
