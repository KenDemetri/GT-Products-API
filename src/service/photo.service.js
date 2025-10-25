import db from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';
import fs from 'fs/promises';

export async function createPhoto(photoData) {
    const { caption, filePath, userId } = photoData;
    const [result] = await db.query(
        'INSERT INTO photos (caption, filePath, userId) VALUES (?, ?, ?)',
        [caption, filePath, userId]
    );
    const [rows] = await db.query('SELECT * FROM photos WHERE id = ?', [result.insertId]);
    return rows[0];
}

export async function getPhotosByUserId(userId) {
    const [photos] = await db.query('SELECT * FROM photos WHERE userId = ?', [userId]);
    return photos;
}

export async function deletePhoto(photoId, userId) {
    const [rows] = await db.query('SELECT * FROM photos WHERE id = ?', [photoId]);
    if (rows.length === 0) {
        throw new ApiError(404, 'Photo not found');
    }
    const photo = rows[0];

    if (photo.userId !== userId) {
        throw new ApiError(403, 'Forbidden: You do not have permission to delete this photo.');
    }

    try {
        await fs.unlink(photo.filePath);
    } catch (error) {
        console.error('Failed to delete file from filesystem:', error);
        // Continue to delete DB record even if file removal fails
    }

    await db.query('DELETE FROM photos WHERE id = ?', [photoId]);
    return;
}
