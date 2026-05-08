import mongoose from "mongoose";

const MediaSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, enum: ["Anime", "Manga", "Manhwa"], required: true },
  number: { type: Number, required: true },
  thumbnailUrl: { type: String, required: false },
  mediaUrl: { type: String, required: false }, // Video URL for Anime
  images: { type: [String], default: [] }, // Array for Manga/Manhwa pages
  // New Professional Fields
  genres: { type: [String], default: [] },
  status: { type: String, enum: ["Ongoing", "Completed", "Hiatus"], default: "Ongoing" },
  rating: { 
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  characters: [{ 
    name: { type: String },
    role: { type: String }, // Main, Supporting
    imageUrl: { type: String }
  }],
  year: { type: Number },
  studio: { type: String },
  author: { type: String }
}, { timestamps: true });

export default mongoose.models.Media || mongoose.model("Media", MediaSchema);