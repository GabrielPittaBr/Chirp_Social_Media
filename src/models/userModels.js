const users = [];
const posts = [];
let nextUserId = 1;
let nextPostId = 1;

// === USERS ===
function createUser(name, email, password) {
  const user = {
    id: nextUserId++,
    name,
    email,
    password
  };
  users.push(user);
  return user;
}

function findUserByEmail(email) {
  return users.find(u => u.email === email);
}

function findUserById(id) {
  return users.find(u => u.id === id);
}

// === POSTS ===
function getAllPosts() {
  return posts
    .map(post => {
      const user = findUserById(post.userId);
      return { ...post, user };
    })
    .sort((a, b) => b.createdAt - a.createdAt);
}

function createPost(userId, content) {
  const post = {
    id: nextPostId++,
    userId,
    content,
    likes: 0,
    comments: [],
    createdAt: new Date()
  };
  posts.push(post);
  return post;
}

function toggleLike(postId) {
  const post = posts.find(p => p.id === postId);
  if (!post) return null;
  post.likes++;
  return post;
}

function addComment(postId, userId, text) {
  const post = posts.find(p => p.id === postId);
  if (!post) return null;
  const user = findUserById(userId);
  post.comments.push({ userName: user.name, text, createdAt: new Date() });
  return post;
}

function deletePost(postId, userId) {
  const idx = posts.findIndex(p => p.id === postId && p.userId === userId);
  if (idx === -1) return false;
  posts.splice(idx, 1);
  return true;
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  getAllPosts,
  createPost,
  toggleLike,
  addComment,
  deletePost
};