require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 5000;

// Validate required env
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 8) {
    console.error("FATAL: Set JWT_SECRET in .env (at least 8 characters).");
    process.exit(1);
}
if (!process.env.MONGO_URI) {
    console.error("FATAL: Set MONGO_URI in .env.");
    process.exit(1);
}

// Connect DB then start server
connectDB()
    .then(() => {
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => {
        console.error("DB connection failed:", err.message);
        process.exit(1);
    });
