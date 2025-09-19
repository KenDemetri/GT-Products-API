// src/controllers/user.controller.js
import { createUser as createUserService, getUserById as getUserByIdService, getAllUsers as getAllUsersService } from '../service/user.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export const createUser = asyncHandler(async (req, res) => {
  const user = await createUserService(req.body);
  res.status(201).json(new ApiResponse(true, 'User created successfully', user));
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await getUserByIdService(req.params.id);
  res.status(200).json(new ApiResponse(true, 'User retrieved successfully', user));
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await getAllUsersService();
  res.status(200).json(new ApiResponse(true, 'Users retrieved successfully', users));
});
