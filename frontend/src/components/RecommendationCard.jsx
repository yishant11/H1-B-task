import { HiOutlineLightBulb } from "react-icons/hi";

export default function RecommendationCard({ recommendation, risk }) {
  const borderColor = {
    High: "border-red-500/30",
    "Medium-High": "border-orange-500/30",
    Medium: "border-amber-500/30",
    Low: "border-green-500/30",
    "Very Low": "border-emerald-500/30",
  };

  const iconBg = {
    High: "bg-red-500/20 text-red-400",
    "Medium-High": "bg-orange-500/20 text-orange-400",
    Medium: "bg-amber-500/20 text-amber-400",
    Low: "bg-green-500/20 text-green-400",
    "Very Low": "bg-emerald-500/20 text-emerald-400",
  };

  return (
    <div
      className={`glass-card p-6 border-l-4 ${
        borderColor[risk] || "border-white/10"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
            iconBg[risk] || "bg-white/10 text-white"
          }`}
        >
          <HiOutlineLightBulb className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Recommendation
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {recommendation}
          </p>
        </div>
      </div>
    </div>
  );
}
