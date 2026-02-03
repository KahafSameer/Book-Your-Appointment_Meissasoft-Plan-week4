const Slot = require("../models/Slot");
const mongoose = require("mongoose");

/**
 * Create slot (admin). Validation: service, startTime, endTime; endTime > startTime.
 */
exports.createSlot = async (req, res) => {
    const { service, startTime, endTime } = req.body;
    if (!service || !startTime || !endTime) {
        return res.status(400).json({ message: "Service, startTime and endTime are required" });
    }
    if (!mongoose.Types.ObjectId.isValid(service)) {
        return res.status(400).json({ message: "Invalid service ID" });
    }
    const start = new Date(startTime);
    const end = new Date(endTime);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        return res.status(400).json({ message: "Invalid date format for startTime or endTime" });
    }
    if (end <= start) {
        return res.status(400).json({ message: "endTime must be after startTime" });
    }
    try {
        const slot = await Slot.create({ service, startTime: start, endTime: end });
        const populated = await Slot.findById(slot._id).populate("service");
        res.status(201).json(populated);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Get all slots (public), populated with service.
 */
exports.getSlots = async (req, res) => {
    try {
        const slots = await Slot.find().populate("service").sort({ startTime: 1 });
        res.json(slots);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Get single slot by ID (public).
 */
exports.getSlotById = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid slot ID" });
    }
    try {
        const slot = await Slot.findById(id).populate("service");
        if (!slot) return res.status(404).json({ message: "Slot not found" });
        res.json(slot);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Update slot (admin). Can update service, startTime, endTime.
 */
exports.updateSlot = async (req, res) => {
    const { id } = req.params;
    const { service, startTime, endTime } = req.body;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid slot ID" });
    }
    try {
        const update = {};
        if (service != null) {
            if (!mongoose.Types.ObjectId.isValid(service)) {
                return res.status(400).json({ message: "Invalid service ID" });
            }
            update.service = service;
        }
        if (startTime != null) update.startTime = new Date(startTime);
        if (endTime != null) update.endTime = new Date(endTime);
        if (update.endTime && update.startTime && update.endTime <= update.startTime) {
            return res.status(400).json({ message: "endTime must be after startTime" });
        }
        const slot = await Slot.findByIdAndUpdate(id, update, { new: true, runValidators: true }).populate("service");
        if (!slot) return res.status(404).json({ message: "Slot not found" });
        res.json(slot);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Delete slot (admin). If slot is booked, booking must be cancelled first.
 */
exports.deleteSlot = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid slot ID" });
    }
    try {
        const Booking = require("../models/Booking");
        const bookingCount = await Booking.countDocuments({ slot: id });
        if (bookingCount > 0) {
            return res.status(400).json({
                message: "Cannot delete slot: it has a booking. Cancel the booking first.",
            });
        }
        const slot = await Slot.findByIdAndDelete(id);
        if (!slot) return res.status(404).json({ message: "Slot not found" });
        res.json({ message: "Slot deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
