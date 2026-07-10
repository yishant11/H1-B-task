import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getHistory, deleteAnalysis, getStats } from "../api/services";
import RiskBadge from "../components/RiskBadge";
import Loading from "../components/Loading";
import ErrorState from "../components/ErrorState";
import {
  RiskDistributionChart,
  TopJobTitlesChart,
  AvgSalaryByStateChart,
} from "../components/Charts";
import {
  HiOutlineTrash,
  HiOutlineSearch,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineChartBar,
  HiOutlineTable,
} from "react-icons/hi";

const formatCurrency = (val) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(val);

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export default function History() {
  const [analyses, setAnalyses] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [activeTab, setActiveTab] = useState("table"); // 'table' | 'charts'

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [historyRes, statsRes] = await Promise.all([
        getHistory({ page, search: search || undefined, limit: 10 }),
        getStats(),
      ]);
      setAnalyses(historyRes.data || []);
      setPagination(historyRes.pagination);
      setStats(statsRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this analysis?")) return;
    try {
      await deleteAnalysis(id);
      toast.success("Analysis deleted.");
      fetchData();
    } catch (err) {
      toast.error("Failed to delete.");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchData();
  };

  if (loading) return <Loading text="Loading history..." />;
  if (error) return <ErrorState message={error} onRetry={fetchData} />;

  return (
    <div className="relative">
      <div className="gradient-orb w-60 h-60 bg-purple-600 -top-20 -left-20" />

      <div className="section-container py-10 sm:py-16 relative">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              Analysis <span className="gradient-text">History</span>
            </h1>
            <p className="text-slate-400 text-sm">
              {pagination?.total || 0} total analyses recorded
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab("table")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "table"
                  ? "bg-primary-500/20 text-primary-400"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <HiOutlineTable className="w-4 h-4" />
              Table
            </button>
            <button
              onClick={() => setActiveTab("charts")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "charts"
                  ? "bg-primary-500/20 text-primary-400"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <HiOutlineChartBar className="w-4 h-4" />
              Charts
            </button>
          </div>
        </div>

        {activeTab === "charts" && stats ? (
          /* ── Charts View ──────────── */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in-up">
            <RiskDistributionChart data={stats.riskDistribution} />
            <TopJobTitlesChart data={stats.topJobTitles} />
            <div className="lg:col-span-2">
              <AvgSalaryByStateChart data={stats.avgSalaryByState} />
            </div>
          </div>
        ) : (
          /* ── Table View ───────────── */
          <div className="animate-fade-in-up">
            {/* Search */}
            <form onSubmit={handleSearch} className="mb-6">
              <div className="relative max-w-md">
                <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by job title, state, city..."
                  className="input-field !pl-10"
                  id="history-search"
                />
              </div>
            </form>

            {analyses.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-slate-400 mb-4">No analyses found.</p>
                <Link to="/dashboard" className="btn-primary text-sm">
                  Create First Analysis
                </Link>
              </div>
            ) : (
              <>
                {/* Table */}
                <div className="glass-card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5">
                          <th className="text-left px-5 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Job Title
                          </th>
                          <th className="text-left px-5 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden sm:table-cell">
                            Location
                          </th>
                          <th className="text-left px-5 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Salary
                          </th>
                          <th className="text-left px-5 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">
                            Level
                          </th>
                          <th className="text-left px-5 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            Risk
                          </th>
                          <th className="text-left px-5 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">
                            Date
                          </th>
                          <th className="px-5 py-4" />
                        </tr>
                      </thead>
                      <tbody>
                        {analyses.map((a, i) => (
                          <tr
                            key={a._id}
                            className="border-b border-white/5 hover:bg-white/[0.03] transition-colors"
                          >
                            <td className="px-5 py-4">
                              <p className="text-sm font-medium text-white">
                                {a.jobTitle}
                              </p>
                            </td>
                            <td className="px-5 py-4 hidden sm:table-cell">
                              <p className="text-sm text-slate-400">
                                {a.city}, {a.state}
                              </p>
                            </td>
                            <td className="px-5 py-4">
                              <p className="text-sm font-semibold text-white">
                                {formatCurrency(a.salary)}
                              </p>
                            </td>
                            <td className="px-5 py-4 hidden md:table-cell">
                              <span className="text-sm text-primary-400 font-medium">
                                {a.calculatedLevel}
                              </span>
                            </td>
                            <td className="px-5 py-4">
                              <RiskBadge risk={a.risk} size="sm" />
                            </td>
                            <td className="px-5 py-4 hidden lg:table-cell">
                              <p className="text-xs text-slate-500">
                                {formatDate(a.createdAt)}
                              </p>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                onClick={() => handleDelete(a._id)}
                                className="p-2 text-slate-500 hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10"
                                title="Delete"
                              >
                                <HiOutlineTrash className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Pagination */}
                {pagination && pagination.pages > 1 && (
                  <div className="flex items-center justify-between mt-6">
                    <p className="text-xs text-slate-500">
                      Page {pagination.page} of {pagination.pages}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="btn-secondary !py-2 !px-3 text-sm disabled:opacity-30"
                      >
                        <HiOutlineChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          setPage((p) => Math.min(pagination.pages, p + 1))
                        }
                        disabled={page === pagination.pages}
                        className="btn-secondary !py-2 !px-3 text-sm disabled:opacity-30"
                      >
                        <HiOutlineChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
