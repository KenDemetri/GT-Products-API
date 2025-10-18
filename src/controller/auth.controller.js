import * as userService from '../service/user.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';

export const registerUser = asyncHandler(async (req, res) => {
    const newUser = await userService.registerUser(req.body);
    res.status(201).json(new ApiResponse(true, 'User registered successfully', newUser));
});
