const Booking = require("../models/Booking");
const Slot = require("../models/Slot");
const mongoose = require("mongoose");

/**
 * Create booking (authenticated user). Duplicate check: user + slot.
 */
exports.createBooking = async (req, res) => {
    const { slotId, serviceId } = req.body;
    const userId = req.user.id;

    if (!slotId || !serviceId) {
        return res.status(400).json({ message: "Slot ID and Service ID are required" });
    }
    if (!mongoose.Types.ObjectId.isValid(slotId) || !mongoose.Types.ObjectId.isValid(serviceId)) {
        return res.status(400).json({ message: "Invalid slot or service ID" });
    }

    try {
        const slot = await Slot.findById(slotId);
        if (!slot) return res.status(404).json({ message: "Slot not found" });
        if (slot.isBooked) return res.status(400).json({ message: "Slot is already booked" });

        const existingBooking = await Booking.findOne({ user: userId, slot: slotId });
        if (existingBooking) {
            return res.status(400).json({ message: "You have already booked this slot" });
        }

        const booking = await Booking.create({ user: userId, slot: slotId, service: serviceId });
        slot.isBooked = true;
        await slot.save();

        const populated = await Booking.findById(booking._id)
            .populate("slot service")
            .populate({ path: "user", select: "name email" });
        res.status(201).json({ message: "Booking created", booking: populated });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Get bookings: admin sees all, client sees own.
 */
exports.getBookings = async (req, res) => {
    const userId = req.user.id;
    const isAdmin = req.user.role === "admin";

    try {
        const filter = isAdmin ? {} : { user: userId };
        const bookings = await Booking.find(filter)
            .populate("slot service")
            .populate({ path: "user", select: "name email" })
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Cancel/delete booking. Client can cancel own; admin can cancel any.
 */
exports.cancelBooking = async (req, res) => {
    const { id } = req.params;
    const userId = req.user.id;
    const isAdmin = req.user.role === "admin";

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid booking ID" });
    }

    try {
        const booking = await Booking.findById(id);
        if (!booking) return res.status(404).json({ message: "Booking not found" });
        if (!isAdmin && booking.user.toString() !== userId) {
            return res.status(403).json({ message: "You can only cancel your own booking" });
        }

        const slot = await Slot.findById(booking.slot);
        if (slot) {
            slot.isBooked = false;
            await slot.save();
        }
        await Booking.findByIdAndDelete(id);
        res.json({ message: "Booking cancelled" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
