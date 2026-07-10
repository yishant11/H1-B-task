const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const { analyze } = require("../controllers/analyzeController");

// POST /api/analyze — analyze a salary offer
router.post(
  "/",
  [
    body("state")
      .trim()
      .notEmpty()
      .withMessage("State is required."),
    body("city")
      .trim()
      .notEmpty()
      .withMessage("City is required."),
    body("jobTitle")
      .trim()
      .notEmpty()
      .withMessage("Job title is required."),
    body("salary")
      .isFloat({ min: 1 })
      .withMessage("Salary must be a positive number."),
    body("experience")
      .isFloat({ min: 0 })
      .withMessage("Experience must be 0 or greater."),
  ],
  analyze
);

module.exports = router;
