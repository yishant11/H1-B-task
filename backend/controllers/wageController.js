const Wage = require("../models/Wage");

/**
 * GET /api/wages
 * Returns all wage records with optional pagination.
 */
const getWages = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const [wages, total] = await Promise.all([
      Wage.find().sort({ state: 1, city: 1, jobTitle: 1 }).skip(skip).limit(limit),
      Wage.countDocuments(),
    ]);

    res.json({
      success: true,
      data: wages,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch wage data.",
      error: error.message,
    });
  }
};

/**
 * GET /api/wages/search
 * Searches wages by state, city, and/or jobTitle (case-insensitive partial match).
 */
const searchWages = async (req, res) => {
  try {
    const { state, city, jobTitle, country } = req.query;
    const filter = {};

    if (country) filter.country = new RegExp(country, "i");
    if (state) filter.state = new RegExp(state, "i");
    if (city) filter.city = new RegExp(city, "i");
    if (jobTitle) filter.jobTitle = new RegExp(jobTitle, "i");

    const wages = await Wage.find(filter)
      .sort({ state: 1, city: 1, jobTitle: 1 })
      .limit(100);

    res.json({
      success: true,
      data: wages,
      count: wages.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to search wage data.",
      error: error.message,
    });
  }
};

/**
 * GET /api/wages/states
 * Returns distinct states for dropdown population.
 */
const getStates = async (req, res) => {
  try {
    const states = await Wage.distinct("state");
    res.json({ success: true, data: states.sort() });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch states.",
      error: error.message,
    });
  }
};

/**
 * GET /api/wages/cities
 * Returns distinct cities for a given state.
 */
const getCities = async (req, res) => {
  try {
    const { state } = req.query;
    const filter = state ? { state: new RegExp(`^${state}$`, "i") } : {};
    const cities = await Wage.distinct("city", filter);
    res.json({ success: true, data: cities.sort() });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch cities.",
      error: error.message,
    });
  }
};

/**
 * GET /api/wages/jobtitles
 * Returns distinct job titles.
 */
const getJobTitles = async (req, res) => {
  try {
    const jobTitles = await Wage.distinct("jobTitle");
    res.json({ success: true, data: jobTitles.sort() });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch job titles.",
      error: error.message,
    });
  }
};

module.exports = { getWages, searchWages, getStates, getCities, getJobTitles };
