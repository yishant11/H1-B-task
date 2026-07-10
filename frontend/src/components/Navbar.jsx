import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import {
  HiOutlineHome,
  HiOutlineChartBar,
  HiOutlineClock,
  HiOutlineGlobeAlt,
  HiOutlineInformationCircle,
} from "react-icons/hi";
import { HiOutlineDocumentMagnifyingGlass } from "react-icons/hi2";

const navLinks = [
  { to: "/", label: "Home", icon: HiOutlineHome },
  { to: "/dashboard", label: "Dashboard", icon: HiOutlineChartBar },
  { to: "/history", label: "History", icon: HiOutlineClock },
  { to: "/wage-explorer", label: "Wage Explorer", icon: HiOutlineGlobeAlt },
  { to: "/about", label: "About", icon: HiOutlineInformationCircle },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-surface-900/80 backdrop-blur-xl border-b border-white/5">
      <div className="section-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-purple-500 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-shadow">
              <HiOutlineDocumentMagnifyingGlass className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-white hidden sm:block">
              H-1B <span className="gradient-text">Analyzer</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-primary-500/15 text-primary-400 shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {label}
              </NavLink>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="hidden sm:inline-flex btn-primary text-sm !py-2 !px-4"
            >
              Analyze Now
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
              aria-label="Toggle menu"
              id="navbar-toggle"
            >
              {isOpen ? (
                <HiX className="w-6 h-6" />
              ) : (
                <HiOutlineMenuAlt3 className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden pb-4 pt-2 animate-fade-in border-t border-white/5 mt-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary-500/15 text-primary-400"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                {label}
              </NavLink>
            ))}
            <Link
              to="/dashboard"
              onClick={() => setIsOpen(false)}
              className="block mt-3 btn-primary text-sm text-center"
            >
              Analyze Now
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
