const errorHandler = (err, req, res, next) => {
  console.error(err.stack);  // Log the error stack for debugging
  res.status(500).json({ message: "Something went wrong!" });  // Return a 500 error with a generic message
};

module.exports = errorHandler;
