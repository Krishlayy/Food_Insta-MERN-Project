// src/pages/CommentsPage.jsx
import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/comments.css";

const CommentsPage = () => {
  const { videoId } = useParams();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  
  const fetchComments = useCallback(async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/comments/${videoId}`);
      setComments(res.data);
    } catch (err) {
      console.error("Error fetching comments:", err);
    }
  }, [videoId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:3000/api/comments",
        { videoId, text },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setText("");
      fetchComments(); 
    } catch (err) {
      console.error("Error posting comment:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="comments-page">
      <div className="comments-header">
        <button onClick={() => navigate(-1)} className="back-btn">← Back</button>
        <h2>Comments</h2>
      </div>

      <div className="comments-content">
        <form onSubmit={handleSubmit} className="comment-input-bar">
          <input
            type="text"
            className="comment-input"
            placeholder="Add a comment..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="comment-send-btn"
          >
            {loading ? "Posting..." : "Post"}
          </button>
        </form>

     
        {comments.length === 0 ? (
          <p className="comments-empty">No comments yet. Be the first!</p>
        ) : (
          <ul className="comments-list">
            {comments.map((comment) => (
              <li key={comment._id} className="comment-item">
                <div className="comment-avatar" aria-hidden="true"></div>
                <div className="comment-main">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="comment-username">{comment.userId?.username || "User"}</span>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                  <span className="comment-date">{new Date(comment.createdAt).toLocaleString()}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CommentsPage;
