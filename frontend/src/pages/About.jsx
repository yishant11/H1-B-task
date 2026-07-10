import {
  HiOutlineShieldCheck,
  HiOutlineInformationCircle,
  HiOutlineScale,
  HiOutlineGlobeAlt,
  HiOutlineChartBar,
  HiOutlineLightBulb,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const sections = [
  {
    icon: HiOutlineInformationCircle,
    title: "What is this tool?",
    content:
      "The H-1B Wage Level Analyzer helps employers, recruiters, and international job applicants evaluate H-1B job offers by comparing the offered salary against Department of Labor prevailing wage data. It provides wage level matching, risk assessment, and actionable recommendations.",
  },
  {
    icon: HiOutlineChartBar,
    title: "How does the analysis work?",
    content:
      "When you submit a job offer, the system looks up the prevailing wage data for the specified occupation and location. It then compares your offered salary against the four wage levels (Level 1 through Level 4) to determine where your offer falls and assesses the associated risk level.",
  },
  {
    icon: HiOutlineScale,
    title: "Understanding Wage Levels",
    content:
      "Level 1 (Entry): For positions requiring basic understanding. Level 2 (Qualified): For positions requiring qualified experience. Level 3 (Experienced): For positions with specialized knowledge. Level 4 (Fully Competent): For positions requiring complete mastery of the occupation.",
  },
  {
    icon: HiOutlineShieldCheck,
    title: "Risk Assessment",
    content:
      'The risk indicator reflects how the offered salary compares to prevailing wage standards. "High Risk" means the salary is below the minimum prevailing wage, while "Very Low Risk" means it meets or exceeds the Level 4 threshold. This is purely informational and not a legal determination.',
  },
  {
    icon: HiOutlineLightBulb,
    title: "Recommendations",
    content:
      "Based on the analysis, the tool provides suggestions on salary adjustments, job duty alignment, and overall positioning. These recommendations are meant to help inform decisions, not to serve as legal advice.",
  },
  {
    icon: HiOutlineGlobeAlt,
    title: "Data Sources",
    content:
      "The current dataset contains sample prevailing wage data across 10 states, 20 cities, and 10 common occupations. The system is architecturally designed to integrate with official Department of Labor prevailing wage datasets in the future.",
  },
];

export default function About() {
  return (
    <div className="relative">
      <div className="gradient-orb w-72 h-72 bg-primary-600 -top-20 left-1/3" />

      <div className="section-container py-10 sm:py-16 relative">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            About the <span className="gradient-text">Analyzer</span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Learn how the H-1B Wage Level Analyzer works, what data it uses,
            and important disclaimers.
          </p>
        </div>

        {/* Info Sections */}
        <div className="max-w-3xl mx-auto space-y-5">
          {sections.map(({ icon: Icon, title, content }, i) => (
            <div
              key={title}
              className="glass-card-hover p-6 animate-fade-in-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-500/15 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Important Disclaimer */}
        <div className="max-w-3xl mx-auto mt-10">
          <div className="glass-card p-8 border-red-500/20 bg-red-500/5 text-center">
            <HiOutlineShieldCheck className="w-10 h-10 text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-3">
              Important Disclaimer
            </h3>
            <p className="text-sm text-red-200/80 leading-relaxed max-w-2xl mx-auto mb-4">
              This tool provides informational analysis based on prevailing wage
              data. It is <strong>not legal advice</strong> and{" "}
              <strong>does not predict USCIS decisions</strong>. The information
              presented should not be relied upon as a substitute for
              professional legal counsel. Always consult with a qualified
              immigration attorney for guidance on H-1B petitions.
            </p>
            <p className="text-xs text-slate-500">
              Data is for demonstration purposes and may not reflect current
              official prevailing wage determinations.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10 animate-fade-in-up">
          <Link to="/dashboard" className="btn-primary">
            Start Analyzing
          </Link>
        </div>
      </div>
    </div>
  );
}
