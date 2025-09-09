let posts = [
    { id: 1, title: "First Post", content: "Hello World!" },
    { id: 2, title: "Second Post", content: "Another post." }
];

export function getAllPosts() {
    return posts;
}

export function getPostById(id) {
    return posts.find(post => post.id === id);
}

export function createPost(data) {
    const newId = posts.length ? Math.max(...posts.map(p => p.id)) + 1 : 1;
    const newPost = { id: newId, ...data };
    posts.push(newPost);
    return newPost;
}

export function updatePost(id, data) {
    const idx = posts.findIndex(post => post.id === id);
    if (idx === -1) return null;
    posts[idx] = { ...posts[idx], ...data };
    return posts[idx];
}

export function deletePost(id) {
    const idx = posts.findIndex(post => post.id === id);
    if (idx === -1) return false;
    posts.splice(idx, 1);
    return true;
}

// PATCH: partial update
export function patchPost(id, data) {
    const idx = posts.findIndex(post => post.id === id);
    if (idx === -1) return null;
    posts[idx] = { ...posts[idx], ...data };
    return posts[idx];
}