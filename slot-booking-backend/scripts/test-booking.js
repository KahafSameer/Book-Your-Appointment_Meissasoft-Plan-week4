require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../src/models/User");
const Slot = require("../src/models/Slot");
const Service = require("../src/models/Service");
const Booking = require("../src/models/Booking");
const { createBooking } = require("../src/controllers/bookingController");

// Mock Express Request/Response
const mockReq = (body, user) => ({
  body,
  user,
});

const mockRes = () => {
  const res = {};
  res.status = (code) => {
    res.statusCode = code;
    return res;
  };
  res.json = (data) => {
    res.data = data;
    return res;
  };
  return res;
};

async function testBooking() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to DB");

    // 1. Get Client User
    const client = await User.findOne({ email: "client@example.com" });
    if (!client) throw new Error("Client not found. Run seed first.");

    // 2. Get a Slot that is NOT booked
    const slot = await Slot.findOne({ isBooked: false }).populate("service");
    if (!slot) throw new Error("No available slots found.");

    console.log(
      `Trying to book slot: ${slot._id} for service: ${slot.service.name}`,
    );

    // 3. Call Controller directly
    const req = mockReq(
      { slotId: slot._id.toString(), serviceId: slot.service._id.toString() },
      { id: client._id.toString(), role: client.role },
    );
    const res = mockRes();

    await createBooking(req, res);

    if (res.statusCode === 201) {
      console.log("SUCCESS: Booking created!");
      console.log(res.data);

      // Clean up
      await Booking.findByIdAndDelete(res.data.booking._id);
      await Slot.findByIdAndUpdate(slot._id, { isBooked: false });
      console.log("Cleanup: Booking deleted and slot freed.");
    } else {
      console.error("FAILURE: Booking creation failed.");
      console.error("Status:", res.statusCode);
      console.error("Data:", res.data);
    }
  } catch (err) {
    console.error("ERROR:", err.message);
  } finally {
    await mongoose.disconnect();
  }
}

testBooking();
