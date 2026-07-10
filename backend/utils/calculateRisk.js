/**
 * Determines the risk level based on the calculated wage level.
 *
 * @param {string} wageLevel - The calculated wage level
 * @returns {string} The risk assessment
 */
function calculateRisk(wageLevel) {
  const riskMap = {
    "Below Prevailing Wage": "High",
    "Level 1": "Medium-High",
    "Level 2": "Medium",
    "Level 3": "Low",
    "Level 4": "Very Low",
  };

  return riskMap[wageLevel] || "Unknown";
}

module.exports = calculateRisk;
