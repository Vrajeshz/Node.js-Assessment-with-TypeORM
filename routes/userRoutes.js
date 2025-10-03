const express = require("express");
const route = express.Router();

const userController = require("./../controllers/userController");

// Register a new user
route.post("/signup", userController.signup);

// Login an existing user
route.post("/login", userController.login);

//G et all users
route.get(
  "/allUser",
  userController.protect,
  userController.restrictTo("admin"), // Admin only
  userController.getAllUser
);

// Get details of the currently logged-in user
route.get("/getMe", userController.protect, userController.getMe);

// Get details of a user by ID
route.get("/:id", userController.protect, userController.getUserById);

module.exports = route;
