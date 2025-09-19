import * as postService from '../service/post.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export const createPost = asyncHandler(async (req, res) => {
    const post = await postService.createPost(req.body);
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
