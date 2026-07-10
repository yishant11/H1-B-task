const { validationResult } = require("express-validator");
const { analyzeOffer } = require("../services/analyzeService");

/**
 * POST /api/analyze
 * Analyzes a salary offer against prevailing wage data.
 */
const analyze = async (req, res) => {
  try {
    // Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Please complete all fields correctly.",
        errors: errors.array(),
      });
    }

    const { country, state, city, jobTitle, salary, experience } = req.body;

    const result = await analyzeOffer({
      country: country || "USA",
      state,
      city,
      jobTitle,
      salary: Number(salary),
      experience: Number(experience),
    });

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    const statusCode = error.message.includes("No prevailing wage data") ? 404 : 500;
    res.status(statusCode).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { analyze };
