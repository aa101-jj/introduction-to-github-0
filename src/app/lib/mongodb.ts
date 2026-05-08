import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable (يرجى تعريف متغير البيئة)");
}

export const connectDB = async () => {
  try {
    if (mongoose.connection.readyState >= 1) {
      return;
    }
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB (تم الاتصال بقاعدة البيانات بنجاح)");
  } catch (error) {
    console.error("Database connection failed (فشل الاتصال بقاعدة البيانات):", error);
  }
};