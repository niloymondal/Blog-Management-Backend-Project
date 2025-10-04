const express = require("express");
const dotenv = require("dotenv");
const blogRoutes = require("./src/routes/blogRoutes");
const errorHandler = require("./src/middlewares/errorHandlers");

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Routes
app.use("/api/blogs", blogRoutes);

// Error Handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`${process.env.APP_NAME || "Server"} running on port ${PORT}`);
});
