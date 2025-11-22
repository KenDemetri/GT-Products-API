import { Router } from 'express';
import { getUserById, getAllUsers } from '../controller/user.controller.js';

const router = Router();

/**
 * @openapi
 * /users:
 *   get:
 *     tags:
 *       - Users
 *     summary: Retrieve a list of users (passwords excluded)
 *     responses:
 *       200:
 *         description: Array of user objects
 */
router.get('/', getAllUsers);

/**
 * @openapi
 * /users/{id}:
 *   get:
 *     tags:
 *       - Users
 *     summary: Retrieve a single user by ID (password excluded)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User object
 */
router.get('/:id', getUserById);

export default router;
 
