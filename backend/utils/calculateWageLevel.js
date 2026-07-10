/**
 * Determines the prevailing wage level based on the offered salary.
 *
 * @param {number} salary - The offered salary
 * @param {object} wageData - Object containing level1, level2, level3, level4
 * @returns {string} The matched wage level
 */
function calculateWageLevel(salary, wageData) {
  const { level1, level2, level3, level4 } = wageData;

  if (salary < level1) {
    return "Below Prevailing Wage";
  } else if (salary >= level1 && salary < level2) {
    return "Level 1";
  } else if (salary >= level2 && salary < level3) {
    return "Level 2";
  } else if (salary >= level3 && salary < level4) {
    return "Level 3";
  } else {
    return "Level 4";
  }
}

module.exports = calculateWageLevel;
