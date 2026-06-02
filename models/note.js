const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      default: "",
    },
    content: {
      type: String,
      default: "",
    },
    color: {
      type: String,
      default: "#ffffff",
      enum: [
        "#ffffff",
        "#f28482",
        "#f4a261",
        "#e9c46a",
        "#2a9d8f",
        "#264653",
        "#e76f51",
      ],
    },
    labels: [String],
    isPinned: {
      type: Boolean,
      default: false,
    },
    isArchived: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Note", noteSchema);
