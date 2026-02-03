const express = require("express");
const app = express();
const cors = require("cors");

// Middlewares
// Middlewares
app.use(cors({ origin: "*", credentials: true })); // Allow all origins for dev
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});
app.use(express.json());

// Health check: GET /api returns 200 so you can verify backend is running
app.get("/api", (req, res) => res.json({ ok: true, message: "Slot Booking API" }));

// API routes
const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const slotRoutes = require("./routes/slotRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/slots", slotRoutes);

// 404 handler: no route matched
app.use((req, res) => {
    res.status(404).json({ message: "Not found", path: req.originalUrl });
});

// Global error handler (for errors passed to next())
app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({
        message: err.message || "Server error",
    });
});

module.exports = app;
