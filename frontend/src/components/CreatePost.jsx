
import { useState } from "react";
import { ImagePlus, X, Send } from "lucide-react";
import "./CreatePost.css";

const CreatePost = ({ user, onCreatePost }) => {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];

    if (selectedImage) {
      setImage(selectedImage);
      setPreview(URL.createObjectURL(selectedImage));
    }
  };

  const removeImage = () => {
    setImage(null);
    setPreview("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!content.trim() && !image) {
      return;
    }

    onCreatePost({ content, image });

    setContent("");
    removeImage();
  };

  return (
    <div className="create-post-card">
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <div className="create-post-user">
          <div className="user-avatar">
            {user?.username?.charAt(0).toUpperCase() || "U"}
          </div>

          <div>
            <h3>{user?.username || "User"}</h3>
            <p>Share something with everyone</p>
          </div>
        </div>

        <textarea
          placeholder="What's on your mind?"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="4"
        />

        {preview && (
          <div className="image-preview">
            <img src={preview} alt="Post preview" />

            <button
              type="button"
              className="remove-image-btn"
              onClick={removeImage}
            >
              <X size={18} />
            </button>
          </div>
        )}

        <div className="create-post-actions">
          <label htmlFor="post-image" className="upload-image-btn">
            <ImagePlus size={20} />
            <span>Add Photo</span>
          </label>

          <input
            type="file"
            id="post-image"
            accept="image/*"
            onChange={handleImageChange}
            hidden
          />

          <button type="submit" className="post-submit-btn">
            <Send size={17} />
            Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
