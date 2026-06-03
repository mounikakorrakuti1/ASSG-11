const validatePost = (title, content) => {

  if (!title || title.trim().length < 5) {
    return "Title must contain at least 5 characters";
  }

  if (!content || content.trim().length < 20) {
    return "Content must contain at least 20 characters";
  }

  return null;
};

module.exports = validatePost;