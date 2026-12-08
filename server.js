
require("dotenv").config();

const app = require("./src/app");
const { connectDB, sequelize } = require("./src/config/database");

// Import models
require("./src/models/user");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    // Synchronize models with the database
    await sequelize.sync();

    console.log("Database models synchronized successfully!");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
