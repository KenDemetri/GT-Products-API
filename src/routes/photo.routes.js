import { Router } from 'express';
import * as photoController from '../controller/photo.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import upload from '../middlewares/multer.middleware.js';

const router = Router();

// Require authentication for all photo routes
router.use(authMiddleware);

router.get('/', photoController.getUserPhotos);
router.delete('/:id', photoController.deleteUserPhoto);
// The 'upload' middleware processes the file upload with the field name 'photo'
router.post('/upload', upload.single('photo'), photoController.uploadPhoto);

/**
 * @openapi
 * /photos/upload:
 *   post:
 *     tags:
 *       - Photos
 *     summary: Upload a photo (multipart/form-data)
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               photo:
 *                 type: string
 *                 format: binary
 *               caption:
 *                 type: string
 *     responses:
 *       201:
 *         description: Photo uploaded
 */

export default router;
