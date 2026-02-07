const cors = require("cors");
const express = require("express");

// Middleware setup
const setupMiddleware = (app) => {
  app.use(cors());
  app.use(express.json());
};

module.exports = setupMiddleware;
