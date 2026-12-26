import express from "express";
import { addComment, createPost, getAllPosts, likePost } from "../controllers/post.controller.js";
import upload from "../middleware/upload.middleware.js"
import auth from "../middleware/auth.middleware.js";

const postRoutes = express.Router();

postRoutes.post("/create", auth, upload.single("image"), createPost);
postRoutes.get("/feed", auth, getAllPosts)
postRoutes.post("/:postId/like", auth, likePost);
postRoutes.post("/:postId/comment", auth, addComment);

export default postRoutes;
