import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { getStates, getCities, getJobTitles } from "../api/services";
import {
  HiOutlineLocationMarker,
  HiOutlineBriefcase,
  HiOutlineCurrencyDollar,
  HiOutlineAcademicCap,
  HiOutlineGlobeAlt,
} from "react-icons/hi";

export default function SalaryForm({ onSubmit, isLoading }) {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [jobTitles, setJobTitles] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      country: "USA",
      state: "",
      city: "",
      jobTitle: "",
      salary: "",
      experience: "",
    },
  });

  const selectedState = watch("state");

  // Load states and job titles on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const [statesRes, titlesRes] = await Promise.all([
          getStates(),
          getJobTitles(),
        ]);
        setStates(statesRes.data || []);
        setJobTitles(titlesRes.data || []);
      } catch (err) {
        console.error("Failed to load form data:", err);
      }
    };
    loadData();
  }, []);

  // Load cities when state changes
  useEffect(() => {
    if (selectedState) {
      getCities(selectedState)
        .then((res) => setCities(res.data || []))
        .catch((err) => console.error("Failed to load cities:", err));
    } else {
      setCities([]);
    }
  }, [selectedState]);

  const inputGroups = [
    {
      name: "country",
      label: "Country",
      type: "text",
      icon: HiOutlineGlobeAlt,
      disabled: true,
      validation: { required: "Country is required" },
    },
    {
      name: "state",
      label: "State",
      type: "select",
      icon: HiOutlineLocationMarker,
      options: states,
      validation: { required: "State is required" },
    },
    {
      name: "city",
      label: "City",
      type: "select",
      icon: HiOutlineLocationMarker,
      options: cities,
      validation: { required: "City is required" },
    },
    {
      name: "jobTitle",
      label: "Job Title",
      type: "select",
      icon: HiOutlineBriefcase,
      options: jobTitles,
      validation: { required: "Job title is required" },
    },
    {
      name: "salary",
      label: "Salary Offered (USD/year)",
      type: "number",
      icon: HiOutlineCurrencyDollar,
      placeholder: "e.g. 120000",
      validation: {
        required: "Salary is required",
        min: { value: 1, message: "Salary must be positive" },
      },
    },
    {
      name: "experience",
      label: "Years of Experience",
      type: "number",
      icon: HiOutlineAcademicCap,
      placeholder: "e.g. 3",
      validation: {
        required: "Experience is required",
        min: { value: 0, message: "Experience must be 0 or greater" },
      },
    },
  ];

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="glass-card p-6 sm:p-8"
      id="salary-form"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-500 rounded-xl flex items-center justify-center">
          <HiOutlineBriefcase className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Analyze Job Offer</h2>
          <p className="text-xs text-slate-400">
            Enter the details of the H-1B job offer
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {inputGroups.map(
          ({
            name,
            label,
            type,
            icon: Icon,
            options,
            placeholder,
            validation,
            disabled,
          }) => (
            <div key={name} className="space-y-1.5">
              <label
                htmlFor={`input-${name}`}
                className="flex items-center gap-1.5 text-sm font-medium text-slate-300"
              >
                <Icon className="w-4 h-4 text-slate-400" />
                {label}
              </label>
              {type === "select" ? (
                <select
                  id={`input-${name}`}
                  {...register(name, validation)}
                  className="input-field appearance-none cursor-pointer"
                >
                  <option value="">Select {label.toLowerCase()}</option>
                  {options.map((opt) => (
                    <option key={opt} value={opt} className="bg-surface-800">
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={`input-${name}`}
                  type={type}
                  step={type === "number" ? "any" : undefined}
                  placeholder={placeholder}
                  disabled={disabled}
                  {...register(name, validation)}
                  className="input-field"
                />
              )}
              {errors[name] && (
                <p className="text-xs text-red-400 mt-0.5">
                  {errors[name].message}
                </p>
              )}
            </div>
          )
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full mt-6 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        id="analyze-button"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <HiOutlineBriefcase className="w-5 h-5" />
            Analyze Offer
          </>
        )}
      </button>
    </form>
  );
}
