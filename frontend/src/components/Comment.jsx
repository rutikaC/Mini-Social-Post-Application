
import { useState } from "react";
import { Send, UserRound } from "lucide-react";
import "./Comment.css";

const Comment = ({ comments = [], onAddComment }) => {
      const [commentText, setCommentText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!commentText.trim()) return;

    onAddComment(commentText.trim());
    setCommentText("");
  };
  return (
     <div className="comment-section">

      {/* all comments*/}
      <div className="comments-list">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <div className="comment-item" key={comment._id}>
              <div className="comment-avatar">
                {comment.username?.charAt(0).toUpperCase() || "U"}
              </div>

              <div className="comment-content">
                <h4>{comment.username || "User"}</h4>
                <p>{comment.text}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="no-comments">
            No comments yet. Be the first to comment!
          </p>
        )}
      </div>

      {/* add comment */}
      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Write a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />

        <button type="submit" disabled={!commentText.trim()}>
          <Send size={18} />
        </button>
      </form>

    </div>
  )
}

export default Comment
