import db from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

export async function createPost(postData, authorId) {
    try {
        const [result] = await db.query(
            'INSERT INTO posts (title, content, author_id) VALUES (?, ?, ?)',
            [postData.title, postData.content, authorId]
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
        JOIN users u ON p.author_id = u.id   -- <-- updated
    `);
    return rows;
}

export async function updatePost(id, postData, userId) {
    const { title, content } = postData;

    const post = await getPostById(id);
    if (post.author_id !== userId && post.authorId !== userId) {
        // support both snake_case and camelCase column naming
        throw new ApiError(403, 'Forbidden: You do not have permission to edit this post.');
    }

    await db.query('UPDATE posts SET title = ?, content = ? WHERE id = ?', [title, content, id]);
    return await getPostById(id);
}

export async function deletePost(id, userId) {
    const post = await getPostById(id);
    if (post.author_id !== userId && post.authorId !== userId) {
        throw new ApiError(403, 'Forbidden: You do not have permission to delete this post.');
    }

    const [result] = await db.query('DELETE FROM posts WHERE id = ?', [id]);
    return result.affectedRows;
}
