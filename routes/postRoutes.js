const express = require("express");
const router = express.Router();

const posts = require("../data/posts");
const validatePost = require("../utils/validation");



router.get("/", (req, res) => {

  let page = parseInt(req.query.page) || 1;
  let limit = parseInt(req.query.limit) || 5;

  if (page <= 0 || limit <= 0) {
    return res.status(400).json({
      message: "Invalid page or limit value"
    });
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const paginatedPosts = posts.slice(startIndex, endIndex);

  const totalPosts = posts.length;
  const totalPages = Math.ceil(totalPosts / limit);

  if (page > totalPages && totalPosts > 0) {
    return res.status(404).json({
      message: "Page not found"
    });
  }

  res.status(200).json({
    totalPosts,
    totalPages,
    currentPage: page,
    posts: paginatedPosts
  });

});



router.get("/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({
      message: "Post not found"
    });
  }

  res.status(200).json(post);

});



router.post("/", (req, res) => {

  const { title, content, author } = req.body;

  const error = validatePost(title, content);

  if (error) {
    return res.status(400).json({
      message: error
    });
  }

  const newPost = {
    id: posts.length + 1,
    title,
    content,
    author,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  posts.push(newPost);

  res.status(201).json({
    message: "Post created successfully",
    post: newPost
  });

});



router.put("/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const post = posts.find(p => p.id === id);

  if (!post) {
    return res.status(404).json({
      message: "Post not found"
    });
  }

  const { title, content, author } = req.body;

  const error = validatePost(title, content);

  if (error) {
    return res.status(400).json({
      message: error
    });
  }

  post.title = title;
  post.content = content;
  post.author = author;
  post.updatedAt = new Date();

  res.status(200).json({
    message: "Post updated successfully",
    post
  });

});



router.delete("/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const index = posts.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Post not found"
    });
  }

  posts.splice(index, 1);

  res.status(200).json({
    message: "Post deleted successfully"
  });

});

module.exports = router;