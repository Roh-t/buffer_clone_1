const mongoose = require("mongoose");
const dotenv = require("dotenv")
dotenv.config()
const logger = console; // simple logger for skeleton


module.exports = async function connectDB() {
    const uri = process.env.MONGO_URI;
    if (!uri) {
        logger.error("MONGO_URI not set in env");
        process.exit(1);
    }


    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        logger.log("MongoDB connected");
    } catch (err) {
        logger.error("MongoDB connection error:", err.message);
        process.exit(1);
    }
};