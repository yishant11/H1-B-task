const mongoose = require("mongoose");

const wageSchema = new mongoose.Schema(
  {
    country: {
      type: String,
      required: [true, "Country is required"],
      trim: true,
      default: "USA",
    },
    state: {
      type: String,
      required: [true, "State is required"],
      trim: true,
      index: true,
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
      index: true,
    },
    jobTitle: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      index: true,
    },
    socCode: {
      type: String,
      trim: true,
    },
    level1: {
      type: Number,
      required: [true, "Level 1 wage is required"],
      min: 0,
    },
    level2: {
      type: Number,
      required: [true, "Level 2 wage is required"],
      min: 0,
    },
    level3: {
      type: Number,
      required: [true, "Level 3 wage is required"],
      min: 0,
    },
    level4: {
      type: Number,
      required: [true, "Level 4 wage is required"],
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient lookups
wageSchema.index({ country: 1, state: 1, city: 1, jobTitle: 1 });

module.exports = mongoose.model("Wage", wageSchema);
