require("dotenv").config();

//import question model
const Question = require("./models/Question");

const express = require("express");
const connectDB = require("./database/db");
const setupMiddleware = require("./middleware/middleware");
const questionsRoute = require("./routes/questions");
const resultsRoute = require("./routes/results");

const app = express();
const PORT = process.env.PORT || 5000; // Use environment variable for PORT
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
setupMiddleware(app);

// Connect to MongoDB
connectDB(MONGODB_URI);

//routes
app.use("/api/questions", questionsRoute);
app.use("/api/results", resultsRoute);
app.use("/api/questions", questionsRoute);

//Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
