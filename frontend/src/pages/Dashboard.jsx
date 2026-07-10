import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import SalaryForm from "../components/SalaryForm";
import { analyzeOffer } from "../api/services";

export default function Dashboard() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleAnalyze = async (formData) => {
    setIsLoading(true);
    try {
      const result = await analyzeOffer({
        ...formData,
        salary: Number(formData.salary),
        experience: Number(formData.experience),
      });
      toast.success("Analysis completed successfully!");
      // Navigate to analysis page with results
      navigate("/analysis", { state: { result: result.data } });
    } catch (error) {
      toast.error(error.message || "Analysis failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      {/* Decorative Orbs */}
      <div className="gradient-orb w-72 h-72 bg-primary-600 -top-20 -right-20" />
      <div className="gradient-orb w-60 h-60 bg-purple-600 bottom-20 -left-20" />

      <div className="section-container py-10 sm:py-16 relative">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Analyze Your <span className="gradient-text">Job Offer</span>
          </h1>
          <p className="text-slate-400 max-w-lg mx-auto">
            Enter the details of the H-1B job offer to compare against
            prevailing wage data and receive a detailed analysis.
          </p>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto animate-fade-in-up">
          <SalaryForm onSubmit={handleAnalyze} isLoading={isLoading} />

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold gradient-text">4</p>
              <p className="text-xs text-slate-400 mt-1">Wage Levels</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold gradient-text">5</p>
              <p className="text-xs text-slate-400 mt-1">Risk Categories</p>
            </div>
            <div className="glass-card p-4 text-center">
              <p className="text-2xl font-bold gradient-text">Instant</p>
              <p className="text-xs text-slate-400 mt-1">Results</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
