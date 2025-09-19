import db from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

export async function createPost(postData) {
    try {
        const [result] = await db.query(
            'INSERT INTO posts (title, content, authorId) VALUES (?, ?, ?)',
            [postData.title, postData.content, postData.authorId]
        );
        return await getPostById(result.insertId);
    } catch (err) {
        if (err.code === 'ER_NO_REFERENCED_ROW_2') {
            throw new ApiError(400, 'Invalid author ID. User does not exist.');
        }
        throw err;
    }
}

export async function getPostById(id) {
    const [rows] = await db.query('SELECT * FROM posts WHERE id = ?', [id]);
    if (rows.length === 0) throw new ApiError(404, 'Post not found');
    return rows[0];
}

export async function getAllPosts() {
    const [rows] = await db.query(`
        SELECT p.id, p.title, p.content, u.username AS authorUsername, u.email AS authorEmail
        FROM posts p
        JOIN users u ON p.authorId = u.id
    `);
    return rows;
}
