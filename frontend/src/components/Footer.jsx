import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-900/50 backdrop-blur-sm mt-auto">
      <div className="section-container py-8">
        {/* Disclaimer */}
        <div className="glass-card p-4 mb-6 border-amber-500/20 bg-amber-500/5">
          <p className="text-xs text-amber-200/80 leading-relaxed text-center">
            ⚠️ <strong>Disclaimer:</strong> This tool provides informational
            analysis based on prevailing wage data. It is not legal advice and
            does not predict USCIS decisions. Consult with an immigration
            attorney for legal guidance.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-primary-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">H1</span>
            </div>
            <span className="text-sm text-slate-400">
              H-1B Wage Level Analyzer
            </span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              to="/about"
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              About
            </Link>
            <Link
              to="/dashboard"
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/wage-explorer"
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Wage Explorer
            </Link>
          </div>

          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
