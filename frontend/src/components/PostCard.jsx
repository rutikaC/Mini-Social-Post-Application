
import { Heart, MessageCircle, MoreHorizontal, UserRound } from "lucide-react";
import "./PostCard.css";

const PostCard = ({ post, onLike, onComment}) => {
if (!post) return null;
  const username = post.user?.username || "User";

  return (
    <article className="post-card">

      {/* post header */}
      <div className="post-header">
        <div className="post-user-info">
          <div className="post-avatar">
            {username.charAt(0).toUpperCase()}
          </div>

          <div className="post-user-details">
            <h3>{username}</h3>
            <span>
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        <button className="post-more-btn" type="button">
          <MoreHorizontal size={22} />
        </button>
      </div>

      {/* post content */}
      {post.content && (
        <p className="post-content">{post.content}</p>
      )}

      {/* post image */}
      {post.image && (
        <div className="post-image-container">
          <img src={post.image} alt="Post" className="post-image" />
        </div>
      )}

      {/* post statistics */}
      <div className="post-stats">
        <span>{post.likesCount ?? post.likes?.length ?? 0} Likes</span>
        <span>
          {post.commentsCount ?? post.comments?.length ?? 0} Comments
        </span>
      </div>

      {/* post actions */}
      <div className="post-actions">
        <button
          type="button"
          className="post-action-btn"
          onClick={() => onLike(post._id)}
        >
          <Heart size={20} />
          <span>Like</span>
        </button>

        <button
          type="button"
          className="post-action-btn"
          onClick={() => onComment(post._id)}
        >
          <MessageCircle size={20} />
          <span>Comment</span>
        </button>
      </div>

    </article>
  );
};

export default PostCard;
