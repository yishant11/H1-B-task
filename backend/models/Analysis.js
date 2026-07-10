const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    salary: {
      type: Number,
      required: true,
      min: 0,
    },
    experience: {
      type: Number,
      required: true,
      min: 0,
    },
    calculatedLevel: {
      type: String,
      required: true,
    },
    risk: {
      type: String,
      required: true,
      enum: ["Very Low", "Low", "Medium", "Medium-High", "High"],
    },
    recommendation: {
      type: String,
      required: true,
    },
    marketSalary: {
      type: Number,
      required: true,
    },
    wageData: {
      level1: Number,
      level2: Number,
      level3: Number,
      level4: Number,
    },
  },
  {
    timestamps: true,
  }
);

analysisSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Analysis", analysisSchema);
