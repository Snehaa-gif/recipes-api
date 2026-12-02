// Controller: the logic for each recipe endpoint
const mongoose = require("mongoose");
const Recipe = require("../models/Recipe");

// Fields a client is allowed to set
const ALLOWED_FIELDS = ["title", "description", "ingredients", "instructions", "cookingTime", "servings", "category"];

function pickAllowed(body = {}) {
  const data = {};
  ALLOWED_FIELDS.forEach((field) => {
    if (body[field] !== undefined) data[field] = body[field];
  });
  return data;
}

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// POST /api/recipes
async function createRecipe(req, res, next) {
  try {
    const recipe = await Recipe.create(pickAllowed(req.body));
    res.status(201).json({ success: true, message: "Recipe created", data: recipe });
  } catch (error) {
    next(error);
  }
}

// GET /api/recipes
async function getAllRecipes(req, res, next) {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: recipes.length, data: recipes });
  } catch (error) {
    next(error);
  }
}

// GET /api/recipes/:id
async function getRecipeById(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid recipe ID" });

    const recipe = await Recipe.findById(id);
    if (!recipe) return res.status(404).json({ success: false, message: "Recipe not found" });

    res.status(200).json({ success: true, data: recipe });
  } catch (error) {
    next(error);
  }
}

// PUT /api/recipes/:id
async function updateRecipe(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid recipe ID" });

    const updates = pickAllowed(req.body);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: "Send at least one field to update" });
    }

    const recipe = await Recipe.findByIdAndUpdate(id, updates, { returnDocument: "after", runValidators: true });
    if (!recipe) return res.status(404).json({ success: false, message: "Recipe not found" });

    res.status(200).json({ success: true, message: "Recipe updated", data: recipe });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/recipes/:id
async function deleteRecipe(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidId(id)) return res.status(400).json({ success: false, message: "Invalid recipe ID" });

    const recipe = await Recipe.findByIdAndDelete(id);
    if (!recipe) return res.status(404).json({ success: false, message: "Recipe not found" });

    res.status(200).json({ success: true, message: "Recipe deleted", data: recipe });
  } catch (error) {
    next(error);
  }
}

module.exports = { createRecipe, getAllRecipes, getRecipeById, updateRecipe, deleteRecipe };
