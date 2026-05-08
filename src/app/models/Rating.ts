import mongoose from "mongoose";

const RatingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  mediaId: { type: mongoose.Schema.Types.ObjectId, ref: "Media", required: true },
  score: { type: Number, required: true, min: 1, max: 5 },
}, { timestamps: true });

export default mongoose.models.Rating || mongoose.model("Rating", RatingSchema);
