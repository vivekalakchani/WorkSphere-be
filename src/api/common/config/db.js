const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const mongoURI = process.env.MONGODB_URL;

const connectToDatabase = async () => {
  try {
    mongoose.set("strictQuery", true);

    await mongoose.connect(mongoURI, {});

    console.log("✅ MongoDB connected:", mongoose.connection.name);

    mongoose.connection.on("disconnected", () => {
      console.warn("⚠️ MongoDB disconnected");
    });

    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB connection error:", err);
    });
  } catch (err) {
    console.error("❌ Initial MongoDB connection error:", err);
    process.exit(1);
  }
};

module.exports = {
  connectToDatabase,
};
