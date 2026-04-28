export const APP_NAME = "RoadWatch";
export const APP_URL = "http://localhost:3000";
export const DEFAULT_LANGUAGE = "en";
export const SUPPORTED_LANGUAGES = ["en", "hi", "ta", "te", "bn", "mr"] as const;

export const CONDITION_THRESHOLDS = {
  EXCELLENT: 90,
  GOOD: 75,
  FAIR: 60,
  POOR: 40,
} as const;

export const SEVERITY_LEVELS = ["Low", "Medium", "High", "Critical"] as const;

export const ROAD_TYPES = ["NH", "SH", "MDR", "Village"] as const;

export const PROJECT_STATUSES = ["Completed", "In Progress", "Delayed", "Not Started"] as const;
