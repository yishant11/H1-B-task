const express = require("express");
const router = express.Router();
const {
  getHistory,
  deleteAnalysis,
  getStats,
} = require("../controllers/historyController");

// GET /api/history — list previous analyses
router.get("/", getHistory);

// GET /api/history/stats — aggregated statistics for charts
router.get("/stats", getStats);

// DELETE /api/history/:id — delete a specific analysis
router.delete("/:id", deleteAnalysis);

module.exports = router;
