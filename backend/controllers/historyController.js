const Analysis = require("../models/Analysis");

/**
 * GET /api/history
 * Returns previous analyses with optional search, filter, and sorting.
 */
const getHistory = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const sortField = req.query.sortBy || "createdAt";
    const sortOrder = req.query.order === "asc" ? 1 : -1;

    // Build filter
    const filter = {};
    if (req.query.jobTitle) {
      filter.jobTitle = new RegExp(req.query.jobTitle, "i");
    }
    if (req.query.state) {
      filter.state = new RegExp(req.query.state, "i");
    }
    if (req.query.city) {
      filter.city = new RegExp(req.query.city, "i");
    }
    if (req.query.risk) {
      filter.risk = req.query.risk;
    }
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search, "i");
      filter.$or = [
        { jobTitle: searchRegex },
        { state: searchRegex },
        { city: searchRegex },
        { calculatedLevel: searchRegex },
      ];
    }

    const [analyses, total] = await Promise.all([
      Analysis.find(filter)
        .sort({ [sortField]: sortOrder })
        .skip(skip)
        .limit(limit),
      Analysis.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: analyses,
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
      message: "Failed to fetch history.",
      error: error.message,
    });
  }
};

/**
 * DELETE /api/history/:id
 * Deletes a specific analysis record.
 */
const deleteAnalysis = async (req, res) => {
  try {
    const analysis = await Analysis.findByIdAndDelete(req.params.id);

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: "Analysis record not found.",
      });
    }

    res.json({
      success: true,
      message: "Analysis deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete analysis.",
      error: error.message,
    });
  }
};

/**
 * GET /api/history/stats
 * Returns aggregated statistics for charts.
 */
const getStats = async (req, res) => {
  try {
    const [riskDistribution, topJobTitles, avgSalaryByState, totalAnalyses] =
      await Promise.all([
        // Risk distribution
        Analysis.aggregate([
          { $group: { _id: "$risk", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
        ]),
        // Top job titles
        Analysis.aggregate([
          { $group: { _id: "$jobTitle", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 10 },
        ]),
        // Average salary by state
        Analysis.aggregate([
          {
            $group: {
              _id: "$state",
              avgSalary: { $avg: "$salary" },
              count: { $sum: 1 },
            },
          },
          { $sort: { avgSalary: -1 } },
        ]),
        // Total count
        Analysis.countDocuments(),
      ]);

    res.json({
      success: true,
      data: {
        riskDistribution: riskDistribution.map((r) => ({
          name: r._id,
          value: r.count,
        })),
        topJobTitles: topJobTitles.map((j) => ({
          name: j._id,
          count: j.count,
        })),
        avgSalaryByState: avgSalaryByState.map((s) => ({
          state: s._id,
          avgSalary: Math.round(s.avgSalary),
          count: s.count,
        })),
        totalAnalyses,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch statistics.",
      error: error.message,
    });
  }
};

module.exports = { getHistory, deleteAnalysis, getStats };
