// Error handling middleware

// Any route that doesn't exist
function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Turns errors into clear JSON responses
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  // Mongoose validation errors -> 400 with every message
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: "Validation failed", errors });
  }
  // Wrong type, e.g. cookingTime: "abc"
  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: `Invalid value for ${err.path}` });
  }
  // Broken JSON in the request body
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Request body is not valid JSON" });
  }

  console.error(err);
  res.status(500).json({ success: false, message: "Something went wrong on the server" });
}

module.exports = { notFound, errorHandler };
