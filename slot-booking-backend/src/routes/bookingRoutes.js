const express = require("express");
const router = express.Router();
const { createBooking, getBookings, cancelBooking } = require("../controllers/bookingController");
const { authenticate } = require("../middleware/authMiddleware");

// GET /bookings - list (admin: all, client: own)
router.get("/", authenticate, getBookings);
// POST /bookings - create booking
router.post("/", authenticate, createBooking);
// DELETE /bookings/:id - cancel booking (own or admin)
router.delete("/:id", authenticate, cancelBooking);

module.exports = router;
