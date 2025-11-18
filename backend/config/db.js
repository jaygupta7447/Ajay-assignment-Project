import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/realtrust");
    console.log("MongoDB Connected ✔");
  } catch (error) {
    console.error("DB Connection Error:", error);
  }
};
