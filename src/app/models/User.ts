import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // Optional for OAuth users
  image: { type: String },
  role: { type: String, default: "USER" },
  readingHistory: [{ 
    mediaId: { type: mongoose.Schema.Types.ObjectId, ref: "Media" },
    chapterNumber: { type: Number },
    viewedAt: { type: Date, default: Date.now }
  }],
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Media" }],
  points: { type: Number, default: 0 },
  contributions: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", UserSchema);
