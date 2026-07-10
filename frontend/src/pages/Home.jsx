import { Link } from "react-router-dom";
import {
  HiOutlineChartBar,
  HiOutlineShieldCheck,
  HiOutlineLightBulb,
  HiOutlineClock,
  HiOutlineGlobeAlt,
  HiOutlineDocumentText,
} from "react-icons/hi";

const features = [
  {
    icon: HiOutlineChartBar,
    title: "Wage Level Analysis",
    desc: "Compare offered salaries against DOL prevailing wage levels for precise positioning.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Risk Assessment",
    desc: "Get clear risk indicators showing how your offer compares to market standards.",
  },
  {
    icon: HiOutlineLightBulb,
    title: "Smart Recommendations",
    desc: "Receive actionable suggestions to strengthen your H-1B filing position.",
  },
  {
    icon: HiOutlineClock,
    title: "Analysis History",
    desc: "Track and compare all your previous wage analyses in one place.",
  },
  {
    icon: HiOutlineGlobeAlt,
    title: "Wage Explorer",
    desc: "Browse prevailing wage data across states, cities, and occupations.",
  },
  {
    icon: HiOutlineDocumentText,
    title: "Detailed Reports",
    desc: "Visual charts and breakdowns of salary positioning against all four wage levels.",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="gradient-orb w-96 h-96 bg-primary-500 -top-48 -left-48" />
      <div className="gradient-orb w-96 h-96 bg-purple-600 top-1/3 -right-48" />
      <div className="gradient-orb w-72 h-72 bg-indigo-600 bottom-20 left-1/4" />

      {/* ── Hero Section ─────────────── */}
      <section className="relative gradient-bg-hero min-h-[85vh] flex items-center">
        <div className="section-container py-20 sm:py-32">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-500/10 border border-primary-500/20 rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
              <span className="text-xs font-medium text-primary-300">
                Prevailing Wage Analysis Tool
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight text-white mb-6 leading-[1.1]">
              H-1B Wage Level{" "}
              <span className="gradient-text">Analyzer</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed text-balance">
              Analyze job offers against prevailing wage data before filing.
              Get instant wage level matching, risk assessment, and actionable
              recommendations.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/dashboard" className="btn-primary text-lg !px-8 !py-4">
                Analyze Now
              </Link>
              <Link to="/wage-explorer" className="btn-secondary text-lg !px-8 !py-4">
                Explore Wages
              </Link>
            </div>

            {/* Trust Indicator */}
            <div className="mt-12 flex items-center justify-center gap-8 text-slate-500">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">200+</p>
                <p className="text-xs">Wage Records</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-center">
                <p className="text-2xl font-bold text-white">10</p>
                <p className="text-xs">States Covered</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-center">
                <p className="text-2xl font-bold text-white">10</p>
                <p className="text-xs">Occupations</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features Grid ────────────── */}
      <section className="relative py-20 sm:py-28">
        <div className="section-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Everything you need to{" "}
              <span className="gradient-text">analyze</span> H-1B offers
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Comprehensive tools for employers, recruiters, and applicants to
              evaluate wage positioning.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <div
                key={title}
                className="glass-card-hover p-6 group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Disclaimer Banner ────────── */}
      <section className="py-12">
        <div className="section-container">
          <div className="glass-card p-8 text-center border-amber-500/20 bg-amber-500/5">
            <p className="text-sm text-amber-200/80 leading-relaxed max-w-3xl mx-auto">
              ⚠️ <strong>Important:</strong> This tool provides informational
              analysis based on prevailing wage data. It is not legal advice and
              does not predict USCIS decisions. Always consult with a qualified
              immigration attorney for legal guidance regarding H-1B petitions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
