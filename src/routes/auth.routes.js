import { Router } from 'express';
import * as authController from '../controller/auth.controller.js';
import { validateRegistration } from '../middlewares/validator.middleware.js';

const router = Router();

router.post('/register', validateRegistration, authController.registerUser);

export default router;
