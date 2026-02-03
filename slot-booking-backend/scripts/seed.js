/**
 * Seed script: creates dummy users (admin + client), services, and slots.
 * Run: node scripts/seed.js (from slot-booking-backend folder, with MONGO_URI in .env)
 */
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../src/models/User");
const Service = require("../src/models/Service");
const Slot = require("../src/models/Slot");
const Booking = require("../src/models/Booking");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/slot-booking";

async function seed() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected for seed.");
    } catch (err) {
        console.error("DB connection error:", err.message);
        process.exit(1);
    }

    // Clear existing data (bookings first due to refs, then slots, services, users)
    await Booking.deleteMany({});
    await Slot.deleteMany({});
    await Service.deleteMany({});
    await User.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const hashedAdmin = await bcrypt.hash("admin123", salt);
    const hashedUser = await bcrypt.hash("user123", salt);

    const admin = await User.create({
        name: "Admin User",
        email: "admin@example.com",
        password: hashedAdmin,
        role: "admin",
    });
    const client = await User.create({
        name: "John Client",
        email: "client@example.com",
        password: hashedUser,
        role: "user",
    });
    console.log("Users created: admin@example.com / admin123, client@example.com / user123");

    const s1 = await Service.create({ name: "Haircut", description: "Standard haircut" });
    const s2 = await Service.create({ name: "Massage", description: "30 min massage" });
    const s3 = await Service.create({ name: "Consultation", description: "15 min consultation" });
    console.log("Services created: Haircut, Massage, Consultation");

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const slotsData = [
        { service: s1._id, startTime: new Date(today.getTime() + 9 * 60 * 60 * 1000), endTime: new Date(today.getTime() + 9 * 60 * 60 * 1000 + 30 * 60000) },
        { service: s1._id, startTime: new Date(today.getTime() + 10 * 60 * 60 * 1000), endTime: new Date(today.getTime() + 10 * 60 * 60 * 1000 + 30 * 60000) },
        { service: s2._id, startTime: new Date(today.getTime() + 14 * 60 * 60 * 1000), endTime: new Date(today.getTime() + 14 * 60 * 60 * 1000 + 30 * 60000) },
        { service: s3._id, startTime: new Date(today.getTime() + 11 * 60 * 60 * 1000), endTime: new Date(today.getTime() + 11 * 60 * 60 * 1000 + 15 * 60000) },
    ];
    await Slot.insertMany(slotsData);
    console.log("Slots created for today.");

    console.log("Seed completed successfully.");
    process.exit(0);
}

seed().catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
});
