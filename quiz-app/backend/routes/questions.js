const express = require("express");
const Question = require("../models/Question");

const router = express.Router();

// GET all questions
router.get("/", async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch questions" });
  }
});

// GET all correct answers
router.get("/correct-answers", async (req, res) => {
  try {
    const questions = await Question.find();
    const correctAnswers = questions.map((question) => question.correctAnswer); // Extract correct answers
    res.json(correctAnswers);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch correct answers" });
  }
});

module.exports = router;
