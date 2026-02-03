const Service = require("../models/Service");
const mongoose = require("mongoose");

/**
 * Create service (admin). Validation: name required.
 */
exports.createService = async (req, res) => {
    const { name, description } = req.body;
    if (!name || !name.trim()) {
        return res.status(400).json({ message: "Service name is required" });
    }
    try {
        const existing = await Service.findOne({ name: name.trim() });
        if (existing) {
            return res.status(400).json({ message: "Service with this name already exists" });
        }
        const service = await Service.create({ name: name.trim(), description: description || "" });
        res.status(201).json(service);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Get all services (public).
 */
exports.getServices = async (req, res) => {
    try {
        const services = await Service.find().sort({ name: 1 });
        res.json(services);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Get single service by ID (public).
 */
exports.getServiceById = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid service ID" });
    }
    try {
        const service = await Service.findById(id);
        if (!service) return res.status(404).json({ message: "Service not found" });
        res.json(service);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Update service (admin).
 */
exports.updateService = async (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid service ID" });
    }
    if (!name || !name.trim()) {
        return res.status(400).json({ message: "Service name is required" });
    }
    try {
        const service = await Service.findByIdAndUpdate(
            id,
            { name: name.trim(), description: description != null ? description : undefined },
            { new: true, runValidators: true }
        );
        if (!service) return res.status(404).json({ message: "Service not found" });
        res.json(service);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/**
 * Delete service (admin). Fails if slots or bookings reference it.
 */
exports.deleteService = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid service ID" });
    }
    try {
        const Slot = require("../models/Slot");
        const Booking = require("../models/Booking");
        const slotCount = await Slot.countDocuments({ service: id });
        const bookingCount = await Booking.countDocuments({ service: id });
        if (slotCount > 0 || bookingCount > 0) {
            return res.status(400).json({
                message: "Cannot delete service: it has slots or bookings. Delete or reassign them first.",
            });
        }
        const service = await Service.findByIdAndDelete(id);
        if (!service) return res.status(404).json({ message: "Service not found" });
        res.json({ message: "Service deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
