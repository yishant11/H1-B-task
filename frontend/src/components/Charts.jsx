import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(val);

const RISK_COLORS = {
  High: "#ef4444",
  "Medium-High": "#f97316",
  Medium: "#f59e0b",
  Low: "#22c55e",
  "Very Low": "#10b981",
};

const CHART_COLORS = ["#6366f1", "#a78bfa", "#c084fc", "#818cf8", "#6ee7b7"];

const CustomTooltip = ({ active, payload, label, formatter }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface-800/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-xl">
      <p className="text-xs text-slate-400 mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name}: {formatter ? formatter(entry.value) : entry.value}
        </p>
      ))}
    </div>
  );
};

// ── Salary vs Wage Levels ──────────────────
export function SalaryVsLevelsChart({ salary, wageData }) {
  if (!wageData) return null;

  const data = [
    { name: "Level 1", wage: wageData.level1, salary },
    { name: "Level 2", wage: wageData.level2, salary },
    { name: "Level 3", wage: wageData.level3, salary },
    { name: "Level 4", wage: wageData.level4, salary },
  ];

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">
        Salary vs. Prevailing Wage Levels
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barGap={8}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={{ stroke: "rgba(255,255,255,0.1)" }} />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={{ stroke: "rgba(255,255,255,0.1)" }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip formatter={formatCurrency} />} />
          <Bar dataKey="wage" name="Prevailing Wage" fill="#6366f1" radius={[6, 6, 0, 0]} />
          <Bar dataKey="salary" name="Offered Salary" fill="#a78bfa" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── Risk Distribution Pie ──────────────────
export function RiskDistributionChart({ data }) {
  if (!data?.length) return null;

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">
        Risk Distribution
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell
                key={entry.name}
                fill={RISK_COLORS[entry.name] || "#6366f1"}
                stroke="transparent"
              />
            ))}
          </Pie>
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              return (
                <div className="bg-surface-800/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-xl">
                  <p className="text-sm font-semibold text-white">
                    {payload[0].name}: {payload[0].value}
                  </p>
                </div>
              );
            }}
          />
          <Legend
            formatter={(value) => (
              <span className="text-xs text-slate-300">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── Top Job Titles Bar Chart ───────────────
export function TopJobTitlesChart({ data }) {
  if (!data?.length) return null;

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">
        Most Common Job Titles
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} layout="vertical" barSize={20}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={{ stroke: "rgba(255,255,255,0.1)" }} />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            width={140}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="count" name="Analyses" fill="#818cf8" radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── Average Salary by State ────────────────
export function AvgSalaryByStateChart({ data }) {
  if (!data?.length) return null;

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">
        Average Salary by State
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barSize={30}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis
            dataKey="state"
            tick={{ fill: "#94a3b8", fontSize: 11 }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            angle={-20}
            textAnchor="end"
            height={60}
          />
          <YAxis
            tick={{ fill: "#94a3b8", fontSize: 12 }}
            axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip formatter={formatCurrency} />} />
          <Bar dataKey="avgSalary" name="Avg Salary" radius={[6, 6, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
