const {
  getAllPosts,
  createPost,
  toggleLike,
  addComment,
  deletePost,
} = require("../models/userModels");

const homeController = {

  index(req, res) {
    const user = req.session.user;
    const posts = getAllPosts();
    res.render("feed", { user, posts });
  },

  newPost(req, res) {
    const { content } = req.body;
    if (content && content.trim()) {
      createPost(req.session.user.id, content.trim());
    }
    res.redirect("/");
  },

  like(req, res) {
    toggleLike(parseInt(req.params.id));
    res.redirect("/");
  },

  comment(req, res) {
    const { text } = req.body;
    if (text && text.trim()) {
      addComment(parseInt(req.params.id), req.session.user.id, text.trim());
    }
    res.redirect("/");
  },

  delete(req, res) {
    deletePost(parseInt(req.params.id), req.session.user.id);
    res.redirect("/");
  },
};

module.exports = homeController;