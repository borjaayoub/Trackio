import dotenv from "dotenv";
import mongoose from "mongoose";
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, "../.env") });

const MONGO_URI = process.env.MONGO_URI;

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log(`
      ############################
        ✅Connected to MongoDB✅
      ############################
      `);
  } catch (error) {
    console.log("Error connecting to MongoDB ❌\n", error);
  }
};

export default connectDB;
