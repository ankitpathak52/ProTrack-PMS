import mongoose from "mongoose";
import env from "../config/env.js";

async function connectDatabase() {
  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log(`Connected to MongoDB -> ${env.MONGODB_URI}`);
  } catch (error) {
    console.error("Connection failed:", error.message);
    process.exit(1);
  }
}

export default connectDatabase;
