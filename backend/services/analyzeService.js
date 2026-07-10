const Wage = require("../models/Wage");
const Analysis = require("../models/Analysis");
const calculateWageLevel = require("../utils/calculateWageLevel");
const calculateRisk = require("../utils/calculateRisk");
const generateRecommendation = require("../utils/generateRecommendation");

/**
 * Analyzes a salary offer against prevailing wage data.
 *
 * @param {object} params - { country, state, city, jobTitle, salary, experience }
 * @returns {object} Analysis result
 * @throws {Error} If no prevailing wage data is found
 */
async function analyzeOffer({ country, state, city, jobTitle, salary, experience }) {
  // Search for matching wage data (case-insensitive)
  const wageData = await Wage.findOne({
    country: new RegExp(`^${country}$`, "i"),
    state: new RegExp(`^${state}$`, "i"),
    city: new RegExp(`^${city}$`, "i"),
    jobTitle: new RegExp(`^${jobTitle}$`, "i"),
  });

  if (!wageData) {
    throw new Error(
      `No prevailing wage data found for "${jobTitle}" in ${city}, ${state}, ${country}. ` +
      `Please verify the location and job title, or try a nearby metropolitan area.`
    );
  }

  // Calculate wage level, risk, and recommendation
  const wageLevel = calculateWageLevel(salary, wageData);
  const risk = calculateRisk(wageLevel);
  const recommendation = generateRecommendation(wageLevel, salary, wageData, experience);

  // Determine the market salary (next level threshold or Level 4)
  let marketSalary;
  if (salary < wageData.level1) {
    marketSalary = wageData.level1;
  } else if (salary < wageData.level2) {
    marketSalary = wageData.level2;
  } else if (salary < wageData.level3) {
    marketSalary = wageData.level3;
  } else if (salary < wageData.level4) {
    marketSalary = wageData.level4;
  } else {
    marketSalary = wageData.level4;
  }

  // Save the analysis to the database
  const analysis = await Analysis.create({
    jobTitle,
    country,
    state,
    city,
    salary,
    experience,
    calculatedLevel: wageLevel,
    risk,
    recommendation,
    marketSalary,
    wageData: {
      level1: wageData.level1,
      level2: wageData.level2,
      level3: wageData.level3,
      level4: wageData.level4,
    },
  });

  return {
    _id: analysis._id,
    jobTitle,
    country,
    state,
    city,
    salary,
    experience,
    marketSalary,
    level: wageLevel,
    risk,
    recommendation,
    wageData: {
      level1: wageData.level1,
      level2: wageData.level2,
      level3: wageData.level3,
      level4: wageData.level4,
    },
    createdAt: analysis.createdAt,
  };
}

module.exports = { analyzeOffer };
