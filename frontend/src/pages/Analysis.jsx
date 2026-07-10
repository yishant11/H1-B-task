import { useLocation, Link, useNavigate } from "react-router-dom";
import RiskBadge from "../components/RiskBadge";
import WageCard from "../components/WageCard";
import RecommendationCard from "../components/RecommendationCard";
import { SalaryVsLevelsChart } from "../components/Charts";
import {
  HiOutlineBriefcase,
  HiOutlineLocationMarker,
  HiOutlineCurrencyDollar,
  HiOutlineArrowLeft,
  HiOutlineTrendingUp,
} from "react-icons/hi";

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(val);

export default function Analysis() {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;

  if (!result) {
    return (
      <div className="section-container py-20 text-center animate-fade-in">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 bg-primary-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <HiOutlineBriefcase className="w-8 h-8 text-primary-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">
            No Analysis Found
          </h2>
          <p className="text-slate-400 mb-6">
            Submit a job offer from the dashboard to see your analysis results
            here.
          </p>
          <Link to="/dashboard" className="btn-primary">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const salaryDiff = result.salary - result.marketSalary;
  const salaryDiffPercent = ((salaryDiff / result.marketSalary) * 100).toFixed(1);

  return (
    <div className="relative">
      <div className="gradient-orb w-72 h-72 bg-primary-600 -top-20 right-10" />

      <div className="section-container py-10 sm:py-16 relative">
        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6"
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              Analysis Results
            </h1>
            <p className="text-slate-400 flex items-center gap-2">
              <HiOutlineLocationMarker className="w-4 h-4" />
              {result.city}, {result.state}
            </p>
          </div>
          <RiskBadge risk={result.risk} size="lg" />
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-fade-in-up">
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-2">
              <HiOutlineBriefcase className="w-4 h-4 text-slate-400" />
              <p className="text-xs text-slate-400">Job Title</p>
            </div>
            <p className="text-lg font-bold text-white">{result.jobTitle}</p>
          </div>
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-2">
              <HiOutlineCurrencyDollar className="w-4 h-4 text-slate-400" />
              <p className="text-xs text-slate-400">Offered Salary</p>
            </div>
            <p className="text-lg font-bold text-white">
              {formatCurrency(result.salary)}
            </p>
          </div>
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-2">
              <HiOutlineTrendingUp className="w-4 h-4 text-slate-400" />
              <p className="text-xs text-slate-400">Market Salary</p>
            </div>
            <p className="text-lg font-bold text-white">
              {formatCurrency(result.marketSalary)}
            </p>
          </div>
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-2">
              <HiOutlineCurrencyDollar className="w-4 h-4 text-slate-400" />
              <p className="text-xs text-slate-400">Salary Difference</p>
            </div>
            <p
              className={`text-lg font-bold ${
                salaryDiff >= 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              {salaryDiff >= 0 ? "+" : ""}
              {formatCurrency(salaryDiff)}{" "}
              <span className="text-sm font-normal">({salaryDiffPercent}%)</span>
            </p>
          </div>
        </div>

        {/* Wage Level Card + Matched Level */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <div className="glass-card p-6 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Matched Wage Level</p>
                <p className="text-3xl font-bold gradient-text mt-1">
                  {result.level}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400">Experience</p>
                <p className="text-xl font-bold text-white">
                  {result.experience} {result.experience === 1 ? "year" : "years"}
                </p>
              </div>
            </div>
          </div>

          <WageCard wageData={result.wageData} highlightLevel={result.level} />
        </div>

        {/* Recommendation */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
          <RecommendationCard
            recommendation={result.recommendation}
            risk={result.risk}
          />
        </div>

        {/* Chart */}
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
          <SalaryVsLevelsChart
            salary={result.salary}
            wageData={result.wageData}
          />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "400ms" }}>
          <Link to="/dashboard" className="btn-primary text-center">
            New Analysis
          </Link>
          <Link to="/history" className="btn-secondary text-center">
            View History
          </Link>
        </div>
      </div>
    </div>
  );
}
