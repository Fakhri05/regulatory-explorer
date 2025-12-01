// src/utils/constants.js

// API Configuration
export const SEC_API_BASE = "https://data.sec.gov";

// Gemini Config (for reference)
export const GEMINI_MODEL = "gemini-1.5-flash";

// SEC Filing Types
export const FILING_TYPES = {
  "10-K": "Annual Report",
  "10-Q": "Quarterly Report",
  "8-K": "Current Events",
  4: "Insider Trading",
  "DEF 14A": "Proxy Statement",
  "S-1": "IPO Registration",
  "13F-HR": "Institutional Holdings",
};

// Sample CIKs for popular companies
export const SAMPLE_COMPANIES = {
  APPLE: "0000320193",
  MICROSOFT: "0000789019",
  TESLA: "0001318605",
  AMAZON: "0001018724",
  GOOGLE: "0001652044",
};

// LocalStorage Keys
export const STORAGE_KEYS = {
  BOOKMARKS: "regulatory_bookmarks",
  RECENT_SEARCHES: "regulatory_recent_searches",
};
