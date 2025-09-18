import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    publishedYear: {
      type: Number,
      min: 0, // to avoid negative years
    },
    genre: {
      type: [String], // e.g., ["Fiction", "Mystery"]
      default: [],
    },
    language: {
      type: String,
      trim: true,
    },
    country: {
      type: String,
      trim: true,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5, // ⭐ rating out of 5
      default: 0,
    },
    summary: {
      type: String,
      trim: true,
    },
    coverImageUrl: {
      type: String, // image URL
    },
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema);
export default Book;
