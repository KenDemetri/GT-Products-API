import { body, validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError.js';

export const validatePost = [
    body('title').notEmpty().withMessage('Title is required'),
    body('content').notEmpty().withMessage('Content is required'),
    body('authorId').isInt({ min: 1 }).withMessage('A valid author ID is required'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return next(new ApiError(400, errors.array().map(e => e.msg).join(', ')));
        }
        next();
    }
];
