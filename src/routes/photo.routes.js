import { Router } from 'express';
import * as photoController from '../controller/photo.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import upload from '../middlewares/multer.middleware.js';

const router = Router();

// Require authentication for all photo routes
router.use(authMiddleware);

router.get('/', photoController.getUserPhotos);
router.delete('/:id', photoController.deleteUserPhoto);
router.post('/upload', upload.single('photo'), photoController.uploadPhoto);

export default router;
