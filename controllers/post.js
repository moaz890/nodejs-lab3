const Post = require("../models/post");
const User = require("../models/user")
// Get all posts
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("userId", "name email");
    res.status(200).json({ status: "success", data: posts });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "userId",
      "username email"
    );
    if (!post) {
      return res
        .status(404)
        .json({ status: "fail", message: "Post not found" });
    }
    res.status(200).json({ status: "success", data: post });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

const createPost = async (req, res) => {
  try {
    const { userId, title, content} = req.body;
    const user = await User.findById(userId);
    if(!user){
        return res.status(404).json({
            message: "User not found"
        })
    }

    const newPost = await Post.create({
        title,
        content,
        userId
    });
    await newPost.save();
    return res.status(201).json({
        message: "Post created",
        post : newPost
    })
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res
        .status(404)
        .json({ status: "fail", message: "Post not found" });
    }
    const { title, content } = req.body;
    post.title = title || post.title;
    post.content = content || post.content;
    res.status(200).json({ status: "success", data: post });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      return res
        .status(404)
        .json({ status: "fail", message: "Post not found" });
    }
    res.status(204).json({ status: "success", data: null });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};