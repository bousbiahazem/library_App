const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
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

  isbn: {
    type: String,
    required: true,
    unique: true,
  },

  genre: {
    type: String,
    enum: ["roman", "sci-fi", "histoire", "technique", "autre"],
    default: "autre",
  },

  available: {
    type: Boolean,
    default: true,
  },

  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  publishedAt: {
    type: Number,
  },
});


module.exports = mongoose.model("Book", bookSchema);