let comments = [
    { id: 1, text: "Nice post!", postId: 1 },
    { id: 2, text: "Thanks for sharing.", postId: 1 },
    { id: 3, text: "Interesting!", postId: 2 }
];

export function getAllComments() {
    return comments;
}

export function getCommentsByPostId(postId) {
    return comments.filter(comment => comment.postId === postId);
}

export function createComment(postId, data) {
    const newId = comments.length ? Math.max(...comments.map(c => c.id)) + 1 : 1;
    const newComment = { id: newId, postId, ...data };
    comments.push(newComment);
    return newComment;
}