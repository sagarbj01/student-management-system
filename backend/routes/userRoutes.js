const express = require("express");
const router = express.Router();
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getStats,
} = require("../controllers/userController");

// Stats route (must be before /:id)
router.get("/stats", getStats);

// CRUD routes
router.route("/").get(getUsers).post(createUser);
router.route("/:id").get(getUserById).put(updateUser).delete(deleteUser);

module.exports = router;
