
const express = require("express");
const userRoutes = require("./routes/userRoutes");
const userManagementRoutes = require("./routes/userManagementRoutes");

const app = express();

app.use(express.json());

// Routes
app.use("/api/auth", userRoutes);
app.use("/api/users", userManagementRoutes);

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "User Management API is running!",
  });
});

module.exports = app;
