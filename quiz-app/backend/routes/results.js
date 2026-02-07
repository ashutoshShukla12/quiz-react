const express = require("express");

const router = express.Router();

// POST results
router.post("/", (req, res) => {
  const { score } = req.body;
  console.log(`User scored: ${score}`);
  res.json({ message: "Result received" });
});

module.exports = router;
