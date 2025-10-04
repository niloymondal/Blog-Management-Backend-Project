const Blog = require("../models/blogModel");  // Import the Blog class

let blogs = [];  // In-memory storage for blogs

// Create Blog
const createBlog = (req, res) => {
    const { title, content, author } = req.body;
    if (!title || !content || !author) {
        return res.status(400).json({ message: "All fields are required" });
    }
    const newBlog = new Blog(title, content, author);  // Create a new Blog instance
    blogs.push(newBlog);  // Save to the in-memory array
    res.status(201).json({ message: "Blog created successfully", blog: newBlog });
};

// Get All Blogs
const getAllBlogs = (req, res) => {
    res.json({ message: "All blogs fetched successfully", blogs });
};

// Get Blog by ID
const getBlogById = (req, res) => {
    const blog = blogs.find(b => b.id === req.params.id);
    if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
    }
    res.json({ message: "Blog fetched successfully", blog });
};

// Update Blog
const updateBlog = (req, res) => {
    const blog = blogs.find(b => b.id === req.params.id);
    if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
    }
    const { title, content } = req.body;
    if (title) blog.title = title;
    if (content) blog.content = content;
    res.json({ message: "Blog updated successfully", blog });
};

// Delete Blog
const deleteBlog = (req, res) => {
    const index = blogs.findIndex(b => b.id === req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: "Blog not found" });
    }
    blogs.splice(index, 1);  // Remove the blog from the array
    res.json({ message: "Blog deleted successfully" });
};

module.exports = { createBlog, getAllBlogs, getBlogById, updateBlog, deleteBlog };
