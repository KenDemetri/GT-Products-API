import { Router } from 'express';
import * as authController from '../controller/auth.controller.js';
import { validateRegistration } from '../middlewares/validator.middleware.js';
import { validateLogin } from '../middlewares/validator.middleware.js';

const router = Router();

router.post('/register', validateRegistration, authController.registerUser);
router.post('/login', validateLogin, authController.loginUser);

export default router;
