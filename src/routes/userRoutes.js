
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

const {
  registerUser,
  loginUser,
} = require("../controllers/userController");

// Register
router.post("/register", registerUser);
// Login
router.post("/login", loginUser);
// Get authenticated user
router.get("/me", authMiddleware, (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Authenticated successfully",
    user: req.user,
  });
});
module.exports = router;
