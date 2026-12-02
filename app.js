// Express app setup: middleware, routes and error handling
// (kept separate from server.js so it can be tested without starting a server)
const path = require("path");
const express = require("express");
const cors = require("cors");
const recipeRoutes = require("./routes/recipeRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json()); // read JSON request bodies

// View: a simple home page that lists the API endpoints
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "views", "index.html")));

// API routes
app.use("/api/recipes", recipeRoutes);

// Errors
app.use(notFound);
app.use(errorHandler);

module.exports = app;
