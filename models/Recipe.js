// Model: the shape of a recipe document and its validation rules
const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [100, "Title can be at most 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description can be at most 500 characters"],
    },
    ingredients: {
      type: [String],
      validate: {
        validator: (list) => Array.isArray(list) && list.length > 0,
        message: "At least one ingredient is required",
      },
    },
    instructions: {
      type: String,
      required: [true, "Instructions are required"],
      trim: true,
    },
    cookingTime: {
      type: Number, // in minutes
      min: [1, "Cooking time must be at least 1 minute"],
    },
    servings: {
      type: Number,
      min: [1, "Servings must be at least 1"],
    },
    category: {
      type: String,
      enum: {
        values: ["Breakfast", "Lunch", "Dinner", "Dessert", "Snack", "Drink"],
        message: "Category must be one of Breakfast, Lunch, Dinner, Dessert, Snack, Drink",
      },
      default: "Dinner",
    },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

module.exports = mongoose.model("Recipe", recipeSchema);
