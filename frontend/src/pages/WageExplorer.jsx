import { useState, useEffect, useCallback } from "react";
import { searchWages, getStates, getCities, getJobTitles } from "../api/services";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import {
  HiOutlineSearch,
  HiOutlineFilter,
  HiOutlineCurrencyDollar,
  HiOutlineLocationMarker,
  HiOutlineBriefcase,
  HiOutlineChevronDown,
} from "react-icons/hi";

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(val);

export default function WageExplorer() {
  const [wages, setWages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [jobTitlesList, setJobTitlesList] = useState([]);
  const [showFilters, setShowFilters] = useState(true);

  const [filters, setFilters] = useState({
    state: "",
    city: "",
    jobTitle: "",
  });

  // Load dropdown data
  useEffect(() => {
    Promise.all([getStates(), getJobTitles()])
      .then(([s, j]) => {
        setStates(s.data || []);
        setJobTitlesList(j.data || []);
      })
      .catch(console.error);
  }, []);

  // Load cities when state changes
  useEffect(() => {
    if (filters.state) {
      getCities(filters.state)
        .then((res) => setCities(res.data || []))
        .catch(console.error);
    } else {
      setCities([]);
    }
  }, [filters.state]);

  // Fetch wages
  const fetchWages = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (filters.state) params.state = filters.state;
      if (filters.city) params.city = filters.city;
      if (filters.jobTitle) params.jobTitle = filters.jobTitle;

      const res = await searchWages(params);
      setWages(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchWages();
  }, [fetchWages]);

  const clearFilters = () => {
    setFilters({ state: "", city: "", jobTitle: "" });
  };

  return (
    <div className="relative">
      <div className="gradient-orb w-72 h-72 bg-indigo-600 -top-20 right-20" />

      <div className="section-container py-10 sm:py-16 relative">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              Wage <span className="gradient-text">Explorer</span>
            </h1>
            <p className="text-slate-400 text-sm">
              Browse prevailing wage data across locations and occupations
            </p>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary flex items-center gap-2 text-sm"
          >
            <HiOutlineFilter className="w-4 h-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
            <HiOutlineChevronDown
              className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="glass-card p-6 mb-8 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                  <HiOutlineLocationMarker className="w-4 h-4 text-slate-400" />
                  State
                </label>
                <select
                  value={filters.state}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, state: e.target.value, city: "" }))
                  }
                  className="input-field appearance-none cursor-pointer"
                  id="filter-state"
                >
                  <option value="">All States</option>
                  {states.map((s) => (
                    <option key={s} value={s} className="bg-surface-800">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                  <HiOutlineLocationMarker className="w-4 h-4 text-slate-400" />
                  City
                </label>
                <select
                  value={filters.city}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, city: e.target.value }))
                  }
                  className="input-field appearance-none cursor-pointer"
                  id="filter-city"
                  disabled={!filters.state}
                >
                  <option value="">All Cities</option>
                  {cities.map((c) => (
                    <option key={c} value={c} className="bg-surface-800">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                  <HiOutlineBriefcase className="w-4 h-4 text-slate-400" />
                  Occupation
                </label>
                <select
                  value={filters.jobTitle}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, jobTitle: e.target.value }))
                  }
                  className="input-field appearance-none cursor-pointer"
                  id="filter-jobtitle"
                >
                  <option value="">All Occupations</option>
                  {jobTitlesList.map((j) => (
                    <option key={j} value={j} className="bg-surface-800">
                      {j}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {(filters.state || filters.city || filters.jobTitle) && (
              <button
                onClick={clearFilters}
                className="mt-4 text-xs text-slate-400 hover:text-white transition-colors underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        )}

        {/* Results */}
        {loading ? (
          <Loading text="Searching wages..." />
        ) : error ? (
          <ErrorState message={error} onRetry={fetchWages} />
        ) : wages.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <HiOutlineSearch className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">
              No wage data found for the selected filters.
            </p>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            <p className="text-sm text-slate-500 mb-4">
              Showing {wages.length} result{wages.length !== 1 ? "s" : ""}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {wages.map((w) => (
                <div
                  key={w._id}
                  className="glass-card-hover p-5 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-base font-semibold text-white group-hover:text-primary-400 transition-colors">
                        {w.jobTitle}
                      </h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                        <HiOutlineLocationMarker className="w-3 h-3" />
                        {w.city}, {w.state}
                      </p>
                    </div>
                    {w.socCode && (
                      <span className="text-[10px] bg-white/5 px-2 py-1 rounded-md text-slate-500 font-mono">
                        {w.socCode}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: "Level 1", value: w.level1, sub: "Entry" },
                      { label: "Level 2", value: w.level2, sub: "Qualified" },
                      { label: "Level 3", value: w.level3, sub: "Experienced" },
                      { label: "Level 4", value: w.level4, sub: "Expert" },
                    ].map(({ label, value, sub }) => (
                      <div
                        key={label}
                        className="bg-white/5 rounded-lg p-2.5 border border-white/5"
                      >
                        <p className="text-[10px] text-slate-500">{label}</p>
                        <p className="text-sm font-bold text-white">
                          {formatCurrency(value)}
                        </p>
                        <p className="text-[9px] text-slate-600">{sub}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
