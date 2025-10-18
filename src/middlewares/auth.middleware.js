import jwt from 'jsonwebtoken';
import { ApiError } from '../utils/ApiError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { getUserById } from '../service/user.service.js';
import config from '../config/index.js';

export const authMiddleware = asyncHandler(async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const secret = config.jwtSecret;
            if (!secret) throw new ApiError(500, 'JWT secret is not configured');
            const decoded = jwt.verify(token, secret);
            req.user = await getUserById(decoded.id);
            next();
        } catch (error) {
            throw new ApiError(401, 'Not authorized, token failed');
        }
    }
    if (!token) {
        throw new ApiError(401, 'Not authorized, no token');
    }
});
