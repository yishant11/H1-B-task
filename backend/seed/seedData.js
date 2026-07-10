const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, "..", ".env") });

const Wage = require("../models/Wage");
const Analysis = require("../models/Analysis");

// ============================================================
// Realistic prevailing wage data (2024 estimates)
// 10 states × 2 cities × 10 occupations = 200 records
// ============================================================

const locations = [
  { state: "California", cities: ["San Jose", "San Francisco"] },
  { state: "Texas", cities: ["Austin", "Dallas"] },
  { state: "Washington", cities: ["Seattle", "Redmond"] },
  { state: "New York", cities: ["New York City", "Buffalo"] },
  { state: "Florida", cities: ["Miami", "Tampa"] },
  { state: "Virginia", cities: ["Arlington", "Richmond"] },
  { state: "Illinois", cities: ["Chicago", "Naperville"] },
  { state: "Ohio", cities: ["Columbus", "Cleveland"] },
  { state: "North Carolina", cities: ["Charlotte", "Raleigh"] },
  { state: "Georgia", cities: ["Atlanta", "Savannah"] },
];

const occupations = [
  {
    jobTitle: "Software Developer",
    socCode: "15-1252",
    baseWages: { level1: 95000, level2: 120000, level3: 148000, level4: 175000 },
  },
  {
    jobTitle: "Data Scientist",
    socCode: "15-2051",
    baseWages: { level1: 98000, level2: 125000, level3: 155000, level4: 185000 },
  },
  {
    jobTitle: "DevOps Engineer",
    socCode: "15-1244",
    baseWages: { level1: 92000, level2: 118000, level3: 145000, level4: 172000 },
  },
  {
    jobTitle: "QA Engineer",
    socCode: "15-1253",
    baseWages: { level1: 72000, level2: 92000, level3: 115000, level4: 138000 },
  },
  {
    jobTitle: "Business Analyst",
    socCode: "13-1111",
    baseWages: { level1: 68000, level2: 88000, level3: 110000, level4: 135000 },
  },
  {
    jobTitle: "Project Manager",
    socCode: "11-9199",
    baseWages: { level1: 78000, level2: 100000, level3: 125000, level4: 152000 },
  },
  {
    jobTitle: "Mechanical Engineer",
    socCode: "17-2141",
    baseWages: { level1: 70000, level2: 88000, level3: 108000, level4: 132000 },
  },
  {
    jobTitle: "Electrical Engineer",
    socCode: "17-2071",
    baseWages: { level1: 75000, level2: 95000, level3: 118000, level4: 142000 },
  },
  {
    jobTitle: "Civil Engineer",
    socCode: "17-2051",
    baseWages: { level1: 65000, level2: 82000, level3: 102000, level4: 125000 },
  },
  {
    jobTitle: "Database Administrator",
    socCode: "15-1242",
    baseWages: { level1: 80000, level2: 102000, level3: 128000, level4: 155000 },
  },
];

// Cost-of-living multipliers per state (relative to national average)
const stateMultipliers = {
  California: 1.25,
  Texas: 0.95,
  Washington: 1.20,
  "New York": 1.18,
  Florida: 0.92,
  Virginia: 1.05,
  Illinois: 1.02,
  Ohio: 0.88,
  "North Carolina": 0.90,
  Georgia: 0.93,
};

// City premium within state (first city is metro hub, second is secondary)
const cityPremiums = [1.05, 0.92];

function generateWageRecords() {
  const records = [];

  for (const location of locations) {
    const stateMultiplier = stateMultipliers[location.state];

    for (let cityIndex = 0; cityIndex < location.cities.length; cityIndex++) {
      const city = location.cities[cityIndex];
      const cityPremium = cityPremiums[cityIndex];

      for (const occupation of occupations) {
        const multiplier = stateMultiplier * cityPremium;

        records.push({
          country: "USA",
          state: location.state,
          city,
          jobTitle: occupation.jobTitle,
          socCode: occupation.socCode,
          level1: Math.round(occupation.baseWages.level1 * multiplier / 1000) * 1000,
          level2: Math.round(occupation.baseWages.level2 * multiplier / 1000) * 1000,
          level3: Math.round(occupation.baseWages.level3 * multiplier / 1000) * 1000,
          level4: Math.round(occupation.baseWages.level4 * multiplier / 1000) * 1000,
        });
      }
    }
  }

  return records;
}

// Sample analysis records for history/charts demo
function generateSampleAnalyses(wageRecords) {
  const sampleAnalyses = [];
  const salaryVariants = [0.85, 0.95, 1.05, 1.15, 1.35];
  const experienceValues = [0, 1, 3, 5, 8];

  // Pick 15 diverse records for sample analyses
  const selectedIndices = [0, 12, 25, 38, 50, 63, 75, 88, 100, 112, 130, 145, 160, 175, 190];

  for (let i = 0; i < selectedIndices.length; i++) {
    const idx = selectedIndices[i] % wageRecords.length;
    const wage = wageRecords[idx];
    const salaryMultiplier = salaryVariants[i % salaryVariants.length];
    const salary = Math.round((wage.level2 * salaryMultiplier) / 1000) * 1000;
    const experience = experienceValues[i % experienceValues.length];

    // Determine level & risk
    let calculatedLevel, risk, marketSalary;
    if (salary < wage.level1) {
      calculatedLevel = "Below Prevailing Wage";
      risk = "High";
      marketSalary = wage.level1;
    } else if (salary < wage.level2) {
      calculatedLevel = "Level 1";
      risk = "Medium-High";
      marketSalary = wage.level2;
    } else if (salary < wage.level3) {
      calculatedLevel = "Level 2";
      risk = "Medium";
      marketSalary = wage.level3;
    } else if (salary < wage.level4) {
      calculatedLevel = "Level 3";
      risk = "Low";
      marketSalary = wage.level4;
    } else {
      calculatedLevel = "Level 4";
      risk = "Very Low";
      marketSalary = wage.level4;
    }

    sampleAnalyses.push({
      jobTitle: wage.jobTitle,
      country: "USA",
      state: wage.state,
      city: wage.city,
      salary,
      experience,
      calculatedLevel,
      risk,
      recommendation: `Salary of $${salary.toLocaleString()} ${calculatedLevel === "Below Prevailing Wage" ? "is below" : "aligns with"} ${calculatedLevel} for ${wage.jobTitle} in ${wage.city}, ${wage.state}.`,
      marketSalary,
      wageData: {
        level1: wage.level1,
        level2: wage.level2,
        level3: wage.level3,
        level4: wage.level4,
      },
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // random date within last 30 days
    });
  }

  return sampleAnalyses;
}

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await Wage.deleteMany({});
    await Analysis.deleteMany({});
    console.log("🗑️  Cleared existing data");

    // Generate and insert wage records
    const wageRecords = generateWageRecords();
    await Wage.insertMany(wageRecords);
    console.log(`📊 Seeded ${wageRecords.length} wage records`);

    // Generate and insert sample analyses
    const sampleAnalyses = generateSampleAnalyses(wageRecords);
    await Analysis.insertMany(sampleAnalyses);
    console.log(`📈 Seeded ${sampleAnalyses.length} sample analysis records`);

    // Print summary
    console.log("\n═══════════════════════════════════════");
    console.log("  SEED DATA SUMMARY");
    console.log("═══════════════════════════════════════");
    console.log(`  States:      ${locations.length}`);
    console.log(`  Cities:      ${locations.length * 2}`);
    console.log(`  Occupations: ${occupations.length}`);
    console.log(`  Wage Records: ${wageRecords.length}`);
    console.log(`  Sample Analyses: ${sampleAnalyses.length}`);
    console.log("═══════════════════════════════════════\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:", error.message);
    process.exit(1);
  }
}

seedDatabase();
