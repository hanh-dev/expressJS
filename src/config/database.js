import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

export const dbConnection = async () => {
  if (!MONGO_URI) {
    console.error("Lỗi: MONGO_URI chưa được định nghĩa trong file .env!");
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Kết nối MongoDB thành công!");
  } catch (error) {
    console.error("❌ Lỗi kết nối DB hoặc khởi động Server:", error.message);
    process.exit(1);
  }
};
