import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  mediaId: { type: mongoose.Schema.Types.ObjectId, ref: "Media", required: true },
  chapterNumber: { type: Number },
  text: { type: String, required: true },
}, { timestamps: true });

export default mongoose.models.Comment || mongoose.model("Comment", CommentSchema);
