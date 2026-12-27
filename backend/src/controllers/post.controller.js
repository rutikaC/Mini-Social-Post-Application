import User from "../models/user.model.js"
import Post from "../models/post.model.js";
import uploadImages from "../utils/uploadImages.js";


const createPost = async (req, res) => {
    try {
        // get data
        const { content } = req.body;
        const image = req.file;

        // validate
        if (!content?.trim() && !image) {
            return res.status(400).json({
                success: false,
                message: "Please provide content or an image"
            });
        }

        // upload image to Cloudinary
        let imageUrl = "";

        if (image) {
            imageUrl = await uploadImages(image.path);
        }

        // create post
        const post = await Post.create({
            user: req.user.id,
            content: content?.trim() || "",
            image: imageUrl
        });

        return res.status(201).json({
            success: true,
            message: "Post created successfully",
            post
        });

    } catch (error) {
        console.log("Create post error:", error);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};



const getAllPosts = async (req, res) => {
    try {
        // get all posts 
        const posts = await Post.find()
            .populate("user", "username")
            .sort({ createdAt: -1 });

        // validate
        if (!posts) {
            return res.status(200).json({
                success: true,
                message: "No posts available",
                posts: []
            });
        }

        // likes and comments
        const formattedPosts = posts.map((post) => ({
            ...post.toObject(),
            likesCount: post.likes.length,
            commentsCount: post.comments.length
        }));

        // res
        return res.status(200).json({
            success: true,
            message: "All posts fetched successfully",
            posts: formattedPosts
        });

    } catch (error) {
        console.log("Get all posts error:", error);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};


const likePost = async (req, res) => {
    try {
        // postId and userId
        const { postId } = req.params;
        const userId = req.user.id;

        //  find post
        const post = await Post.findById(postId);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found"
            });
        }

        // arledyLiked post
        const alreadyLiked = post.likes.some(
            (like) => like.user.toString() === userId.toString()
        );

        if (alreadyLiked) {
            return res.status(409).json({
                success: false,
                message: "You have already liked this post"
            });
        }

        // check login user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        //  add like
        post.likes.push({
            user: userId,
            username: user.username
        });

        //  save post
        await post.save();

        // res
        return res.status(200).json({
            success: true,
            message: "Post liked successfully",
            likeCount: post.likes.length,
            post
        });

    } catch (error) {
        console.log("Like post error:", error);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};


const addComment = async (req, res) => {
    try {
        // post and userId
        const { postId } = req.params;
        const { text } = req.body;
        const userId = req.user.id;

        // validate
        if (!text ) {
            return res.status(400).json({
                success: false,
                message: "Comment cannot be empty"
            });
        }

        // find post
        const post = await Post.findById(postId);

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found"
            });
        }

        //login user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // add comment
        post.comments.push({
            user: userId,
            username: user.username,
            text: text.trim()
        });

        // save post
        await post.save();

        // res
        return res.status(201).json({
            success: true,
            message: "Comment added successfully",
            comments: post.comments
        });

    } catch (error) {
        console.log("Add comment error:", error);

        return res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
};

export { createPost, getAllPosts, likePost, addComment };
