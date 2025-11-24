const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { sequelize } = require("./src/db");
const errorHandler = require("./src/middlewares/errorHandler");

// Load env
dotenv.config();

const app = express();


app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", require("./src/routes/auth"));
app.use("/api/employees", require("./src/routes/employees"));
app.use("/api/teams", require("./src/routes/teams"));

// Error Handler (must be last)
app.use(errorHandler);

// Start server + DB sync
const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await sequelize.sync(); // Auto-create SQLite tables
    console.log("SQLite synced successfully.");

    app.listen(PORT, () =>
      console.log(`Server running at http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("DB Sync Error:", err);
  }
})();
