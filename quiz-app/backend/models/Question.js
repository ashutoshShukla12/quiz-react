const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Question text is required"],
      trim: true,
    },
    answers: {
      type: [String],
      validate: [(arr) => arr.length >= 2, "At least two answers are required"],
    },
    correctAnswer: {
      type: String,
      required: [true, "Correct answer is required"],
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  },
);

module.exports = mongoose.model("Question", questionSchema);
