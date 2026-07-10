export default function RiskBadge({ risk, size = "md" }) {
  const config = {
    High: {
      bg: "bg-red-500/15",
      border: "border-red-500/30",
      text: "text-red-400",
      dot: "bg-red-500",
      glow: "shadow-red-500/20",
    },
    "Medium-High": {
      bg: "bg-orange-500/15",
      border: "border-orange-500/30",
      text: "text-orange-400",
      dot: "bg-orange-500",
      glow: "shadow-orange-500/20",
    },
    Medium: {
      bg: "bg-amber-500/15",
      border: "border-amber-500/30",
      text: "text-amber-400",
      dot: "bg-amber-500",
      glow: "shadow-amber-500/20",
    },
    Low: {
      bg: "bg-green-500/15",
      border: "border-green-500/30",
      text: "text-green-400",
      dot: "bg-green-500",
      glow: "shadow-green-500/20",
    },
    "Very Low": {
      bg: "bg-emerald-500/15",
      border: "border-emerald-500/30",
      text: "text-emerald-400",
      dot: "bg-emerald-500",
      glow: "shadow-emerald-500/20",
    },
  };

  const sizeClasses = {
    sm: "text-xs px-2.5 py-1",
    md: "text-sm px-3 py-1.5",
    lg: "text-base px-4 py-2",
  };

  const style = config[risk] || config.Medium;

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-full border
        ${style.bg} ${style.border} ${style.text} ${style.glow}
        ${sizeClasses[size]} shadow-sm`}
    >
      <span
        className={`w-2 h-2 rounded-full ${style.dot} animate-pulse`}
      />
      {risk} Risk
    </span>
  );
}
