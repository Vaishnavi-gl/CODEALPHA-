const express = require("express");
const router = express.Router();

const Post = require("../models/Post");


// ==========================================
// CREATE POST
// ==========================================

router.post("/", async (req, res) => {

    try {

        const newPost = new Post({

            content: req.body.content,

            authorName:
                req.body.authorName ||
                "SocialConnect User"

        });

        const savedPost =
            await newPost.save();

        console.log(
            "✅ Post saved successfully"
        );

        res.status(201).json({

            message:
                "Post created successfully!",

            post: savedPost

        });

    } catch (error) {

        console.log(
            "❌ POST ERROR:",
            error
        );

        res.status(500).json({

            message: "Server error!",

            error: error.message

        });

    }

});


// ==========================================
// GET ALL POSTS
// ==========================================

router.get("/", async (req, res) => {

    try {

        const posts =
            await Post
                .find()
                .sort({
                    createdAt: -1
                });

        res.json(posts);

    } catch (error) {

        console.log(
            "❌ GET POSTS ERROR:",
            error
        );

        res.status(500).json({

            message: "Server error!"

        });

    }

});


// ==========================================
// LIKE POST
// ==========================================

router.put("/:id/like", async (req, res) => {

    try {

        const post =
            await Post.findById(
                req.params.id
            );

        if (!post) {

            return res.status(404).json({

                message:
                    "Post not found"

            });

        }

        post.likes += 1;

        await post.save();

        res.json({

            message:
                "Post liked successfully!",

            likes: post.likes

        });

    } catch (error) {

        console.log(
            "❌ LIKE ERROR:",
            error
        );

        res.status(500).json({

            message:
                "Server error!"

        });

    }

});


// ==========================================
// ADD COMMENT
// ==========================================

router.put("/:id/comment", async (req, res) => {

    try {

        const post =
            await Post.findById(
                req.params.id
            );

        if (!post) {

            return res.status(404).json({

                message:
                    "Post not found"

            });

        }

        post.comments.push({

            text: req.body.text

        });

        await post.save();

        res.json({

            message:
                "Comment added successfully!",

            post: post

        });

    } catch (error) {

        console.log(
            "❌ COMMENT ERROR:",
            error
        );

        res.status(500).json({

            message:
                "Server error!"

        });

    }

});


// ==========================================
// DELETE POST
// ==========================================

router.delete("/:id", async (req, res) => {

    try {

        console.log(
            "🗑️ Delete request received:",
            req.params.id
        );

        const post =
            await Post.findById(
                req.params.id
            );

        if (!post) {

            return res.status(404).json({

                message:
                    "Post not found!"

            });

        }

        await Post.findByIdAndDelete(
            req.params.id
        );

        console.log(
            "✅ Post deleted successfully"
        );

        res.status(200).json({

            message:
                "Post deleted successfully!"

        });

    } catch (error) {

        console.log(
            "❌ DELETE POST ERROR:",
            error
        );

        res.status(500).json({

            message:
                "Failed to delete post!",

            error:
                error.message

        });

    }

});


// ==========================================
// EXPORT ROUTER
// ==========================================

module.exports = router;