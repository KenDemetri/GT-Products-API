// src/routes/user.routes.js
import { Router } from 'express';
import { createUser, getUserById, getAllUsers } from '../controller/user.controller.js';

const router = Router();

router.post('/', createUser);
router.get('/', getAllUsers);
router.get('/:id', getUserById);

export default router;
