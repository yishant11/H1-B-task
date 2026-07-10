import { HiOutlineCurrencyDollar } from "react-icons/hi";

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(val);

export default function WageCard({ wageData, highlightLevel }) {
  const levels = [
    { key: "level1", label: "Level 1", sublabel: "Entry Level" },
    { key: "level2", label: "Level 2", sublabel: "Qualified" },
    { key: "level3", label: "Level 3", sublabel: "Experienced" },
    { key: "level4", label: "Level 4", sublabel: "Fully Competent" },
  ];

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center">
          <HiOutlineCurrencyDollar className="w-5 h-5 text-primary-400" />
        </div>
        <h3 className="text-lg font-semibold text-white">Prevailing Wage Levels</h3>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {levels.map(({ key, label, sublabel }) => {
          const isHighlighted =
            highlightLevel &&
            highlightLevel.toLowerCase().includes(key.replace("level", ""));
          return (
            <div
              key={key}
              className={`relative rounded-xl p-4 border transition-all duration-300 ${
                isHighlighted
                  ? "bg-primary-500/15 border-primary-500/40 shadow-lg shadow-primary-500/10"
                  : "bg-white/5 border-white/10 hover:bg-white/[0.08]"
              }`}
            >
              {isHighlighted && (
                <span className="absolute -top-2 right-2 text-[10px] bg-primary-500 text-white px-2 py-0.5 rounded-full font-semibold">
                  MATCHED
                </span>
              )}
              <p className="text-xs text-slate-400 mb-1">{label}</p>
              <p className="text-lg font-bold text-white">
                {wageData?.[key] ? formatCurrency(wageData[key]) : "—"}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">{sublabel}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
