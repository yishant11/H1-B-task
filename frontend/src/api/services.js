import api from "./axios";

// ── Wage APIs ──────────────────────────────
export const getWages = (params = {}) =>
  api.get("/wages", { params }).then((r) => r.data);

export const searchWages = (params = {}) =>
  api.get("/wages/search", { params }).then((r) => r.data);

export const getStates = () =>
  api.get("/wages/states").then((r) => r.data);

export const getCities = (state) =>
  api.get("/wages/cities", { params: { state } }).then((r) => r.data);

export const getJobTitles = () =>
  api.get("/wages/jobtitles").then((r) => r.data);

// ── Analyze API ────────────────────────────
export const analyzeOffer = (data) =>
  api.post("/analyze", data).then((r) => r.data);

// ── History APIs ───────────────────────────
export const getHistory = (params = {}) =>
  api.get("/history", { params }).then((r) => r.data);

export const getStats = () =>
  api.get("/history/stats").then((r) => r.data);

export const deleteAnalysis = (id) =>
  api.delete(`/history/${id}`).then((r) => r.data);
