# Recipes API

A CRUD (Create, Read, Update, Delete) REST API for managing recipes, built with **Node.js**, **Express.js** and **Mongoose (MongoDB)**, following the **MVC** pattern.

- **Live API:** https://recipes-api-gykt.onrender.com (try [/api/recipes](https://recipes-api-gykt.onrender.com/api/recipes); the free server sleeps when idle, so the first request can take up to a minute)
- **Postman documentation:** see [`postman/Recipes-API.postman_collection.json`](postman/Recipes-API.postman_collection.json)

## Endpoints

| Method | Endpoint | Controller | What it does |
| --- | --- | --- | --- |
| POST | `/api/recipes` | `createRecipe` | Create a new recipe |
| GET | `/api/recipes` | `getAllRecipes` | Get all recipes (newest first) |
| GET | `/api/recipes/:id` | `getRecipeById` | Get one recipe by ID |
| PUT | `/api/recipes/:id` | `updateRecipe` | Update a recipe by ID |
| DELETE | `/api/recipes/:id` | `deleteRecipe` | Delete a recipe by ID |

## Recipe fields

| Field | Type | Rules |
| --- | --- | --- |
| `title` | String | Required, 3-100 characters |
| `description` | String | Optional, up to 500 characters |
| `ingredients` | [String] | At least one ingredient |
| `instructions` | String | Required |
| `cookingTime` | Number | Minutes, at least 1 |
| `servings` | Number | At least 1 |
| `category` | String | Breakfast, Lunch, Dinner, Dessert, Snack or Drink (default Dinner) |

`createdAt` and `updatedAt` are added automatically.

## Sample request and response

**POST** `/api/recipes`

```json
{
  "title": "Mango Lassi",
  "description": "Chilled mango yogurt drink",
  "ingredients": ["2 ripe mangoes", "1 cup yogurt", "2 tbsp sugar"],
  "instructions": "Blend everything until smooth and serve cold.",
  "cookingTime": 5,
  "servings": 2,
  "category": "Drink"
}
```

**201 Created**

```json
{
  "success": true,
  "message": "Recipe created",
  "data": {
    "_id": "6b1017f569ecf491ca97a214",
    "title": "Mango Lassi",
    "ingredients": ["2 ripe mangoes", "1 cup yogurt", "2 tbsp sugar"],
    "category": "Drink",
    "...": "..."
  }
}
```

Sample requests and responses for every endpoint, including the error cases, are in the Postman collection.

## Error handling

Every response has `success: true` or `false`. Errors return a clear `message`:

| Status | When |
| --- | --- |
| 400 | Validation failed (lists every problem in `errors`), invalid ID, wrong value type, empty update, broken JSON |
| 404 | Recipe not found, or the route does not exist |
| 500 | Unexpected server error |

Example:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Instructions are required", "Title must be at least 3 characters"]
}
```

## Project structure (MVC)

```
recipes-api/
├── config/db.js                      # MongoDB connection
├── models/Recipe.js                  # Model: schema and validation
├── controllers/recipeController.js   # Controller: logic for each endpoint
├── routes/recipeRoutes.js            # URLs -> controller functions
├── views/index.html                  # View: home page listing the endpoints
├── middleware/errorHandler.js        # 404 and error responses
├── postman/                          # Postman collection (API docs)
├── app.js                            # Express app setup
└── server.js                         # Entry point
```

## Run locally

```bash
git clone https://github.com/Snehaa-gif/recipes-api.git
cd recipes-api
npm install
cp .env.example .env    # then put your MongoDB connection string in MONGODB_URI
npm start               # http://localhost:5000
```

To try the API in Postman, import `postman/Recipes-API.postman_collection.json` and set `baseUrl`.
