const express = require('express');
const Comment = require("../models/comment.model.js");
const { verifyToken } = require("../middlewares/auth.js");

const router = express.Router();

// ✅ Get all comments for a video
router.get("/:videoId", async (req, res) => {
  try {
    const comments = await Comment.find({ videoId: req.params.videoId })
      .populate("userId", "username")
      .sort({ createdAt: -1 });
    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Add a new comment
router.post("/", verifyToken, async (req, res) => {
  try {
    const { videoId, text } = req.body;
    const newComment = await Comment.create({
      videoId,
      text,
      userId: req.user._id
    });
    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;
