
import { useEffect, useState } from "react";
import api from "../services/api";

import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/postCard";
import Comment from "../components/Comment"
import { useAuth } from "../context/AuthContext";

import "./Home.css";

const API_URL = import.meta.env.VITE_API_URL ;

const Home = () => {
  const { user, accessToken, logout } = useAuth();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openComments, setOpenComments] = useState(null);

  // fetch all posts
  const fetchPosts = async () => {
    try {
      setError("");

     const response = await api.get("/post/feed");

      setPosts(response.data.posts || []);
    } catch (error) {
      console.log("Fetch posts error:", error);
      setError("Unable to load posts. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // create post
  const handleCreatePost = async ({ content, image }) => {
    try {
      const formData = new FormData();

      formData.append("content", content);

      if (image) {
        formData.append("image", image);
      }

      await api.post("/post/create", formData, {
  headers: {
    Authorization: `Bearer ${accessToken}`,
  },
});

      await fetchPosts();
    } catch (error) {
      console.log("Create post error:", error);
      alert(error.response?.data?.message || "Failed to create post");
    }
  };

  // like post
  const handleLike = async (postId) => {
    try {
      console.log("Liking post:", postId);

      const response = await api.post(
        `/post/${postId}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

       console.log("Like response:", response.data);

      setPosts((previousPosts) =>
        previousPosts.map((post) =>
          post._id === postId
            ? {
                ...post,
                likes: response.data.post.likes,
                likesCount: response.data.likeCount,
              }
            : post
        )
      );
    } catch (error) {
       console.log("Like error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Unable to like post");
    }
  };

  // open  comments
  const handleComment = (postId) => {
    setOpenComments((previous) =>
      previous === postId ? null : postId
    );
  };

  // add comment
  const handleAddComment = async (postId, text) => {
    try {
      const response = await api.post(
        `post/${postId}/comment`,
        { text },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      setPosts((previousPosts) =>
        previousPosts.map((post) =>
          post._id === postId
            ? {
                ...post,
                comments: response.data.comments,
                commentsCount: response.data.comments.length,
              }
            : post
        )
      );
    } catch (error) {
      alert(error.response?.data?.message || "Unable to add comment");
    }
  };

  return (
    <div className="home-page">
      <Navbar user={user} onLogout={logout} />

      <main className="home-container">
        <section className="home-feed">

          <CreatePost
            user={user}
            onCreatePost={handleCreatePost}
          />

          <div className="feed-heading">
            <h2>Recent Posts</h2>
            <p>See what's happening in your community.</p>
          </div>

          {loading && <p className="feed-message">Loading posts...</p>}

          {error && <p className="feed-error">{error}</p>}

          {!loading && !error && posts.length === 0 && (
            <p className="feed-message">
              No posts yet. Be the first to share something!
            </p>
          )}

          <div className="posts-list">
            {posts.map((post) => (
              <div key={post._id}>
                <PostCard
                  post={post}
                  onLike={handleLike}
                  onComment={handleComment}
                />

                {openComments === post._id && (
                  <Comment
                    comments={post.comments || []}
                    onAddComment={(text) =>
                      handleAddComment(post._id, text)
                    }
                  />
                )}
              </div>
            ))}
          </div>

        </section>
      </main>
    </div>
  );
};

export default Home;
