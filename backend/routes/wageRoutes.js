const express = require("express");
const router = express.Router();
const {
  getWages,
  searchWages,
  getStates,
  getCities,
  getJobTitles,
} = require("../controllers/wageController");

// GET /api/wages — list all wages (paginated)
router.get("/", getWages);

// GET /api/wages/search — search wages by filters
router.get("/search", searchWages);

// GET /api/wages/states — distinct states
router.get("/states", getStates);

// GET /api/wages/cities — distinct cities (optional ?state=)
router.get("/cities", getCities);

// GET /api/wages/jobtitles — distinct job titles
router.get("/jobtitles", getJobTitles);

module.exports = router;
