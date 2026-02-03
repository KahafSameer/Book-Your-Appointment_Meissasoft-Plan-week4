const mongoose = require("mongoose");

/**
 * Connect to MongoDB. Returns a Promise so server can await before listening.
 */
const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
    return mongoose.connection;
};

module.exports = connectDB;
