/**
 * Generates a recommendation based on the analysis results.
 *
 * @param {string} wageLevel - The calculated wage level
 * @param {number} salary - The offered salary
 * @param {object} wageData - The prevailing wage data (level1–level4)
 * @param {number} experience - Years of experience
 * @returns {string} A detailed recommendation string
 */
function generateRecommendation(wageLevel, salary, wageData, experience) {
  const { level1, level2, level3, level4 } = wageData;
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  switch (wageLevel) {
    case "Below Prevailing Wage":
      return (
        `The offered salary of ${formatter.format(salary)} is below the Level 1 prevailing wage of ${formatter.format(level1)}. ` +
        `This may lead to a Request for Evidence (RFE) or denial. ` +
        `Consider increasing the salary to at least ${formatter.format(level1)} to meet the minimum prevailing wage requirement.`
      );

    case "Level 1":
      if (experience > 2) {
        return (
          `The offered salary of ${formatter.format(salary)} falls within Level 1 (${formatter.format(level1)} – ${formatter.format(level2 - 1)}). ` +
          `However, with ${experience} years of experience, USCIS may expect a higher wage level. ` +
          `Consider increasing the salary to at least ${formatter.format(level2)} (Level 2) to better align with the experience level.`
        );
      }
      return (
        `The offered salary of ${formatter.format(salary)} aligns with Level 1 prevailing wage (${formatter.format(level1)} – ${formatter.format(level2 - 1)}). ` +
        `This is typically appropriate for entry-level positions. ` +
        `Ensure the job duties accurately reflect an entry-level role to support this wage level.`
      );

    case "Level 2":
      return (
        `The offered salary of ${formatter.format(salary)} aligns with Level 2 prevailing wage (${formatter.format(level2)} – ${formatter.format(level3 - 1)}). ` +
        `This level is generally appropriate for positions requiring some experience and specialized skills. ` +
        `The salary positioning appears competitive for this wage level.`
      );

    case "Level 3":
      return (
        `The offered salary of ${formatter.format(salary)} aligns with Level 3 prevailing wage (${formatter.format(level3)} – ${formatter.format(level4 - 1)}). ` +
        `This level is appropriate for experienced workers who have a higher degree of supervision responsibilities. ` +
        `This is a strong salary position that demonstrates competitive compensation.`
      );

    case "Level 4":
      return (
        `The offered salary of ${formatter.format(salary)} meets or exceeds the Level 4 prevailing wage of ${formatter.format(level4)}. ` +
        `This is the highest wage level, appropriate for fully competent workers with specialized expertise. ` +
        `This salary positioning is excellent and demonstrates strong employer commitment.`
      );

    default:
      return "Unable to generate recommendation. Please verify the input data.";
  }
}

module.exports = generateRecommendation;
