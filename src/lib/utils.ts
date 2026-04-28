import { format } from "date-fns";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ComplaintStatus, Language, Officer, RoadType, Severity } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(amount % 10000000 === 0 ? 0 : 1)} Crore`;
  }

  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(amount % 100000 === 0 ? 0 : 1)} Lakh`;
  }

  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatDate(date: string | Date) {
  return format(new Date(date), "dd MMM yyyy");
}

export function getConditionLabel(score: number) {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Good";
  if (score >= 60) return "Fair";
  if (score >= 40) return "Poor";
  return "Critical";
}

export function getConditionColor(score: number) {
  if (score >= 90) return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
  if (score >= 75) return "text-green-400 bg-green-400/10 border-green-400/20";
  if (score >= 60) return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
  if (score >= 40) return "text-orange-400 bg-orange-400/10 border-orange-400/20";
  return "text-red-400 bg-red-400/10 border-red-400/20";
}

export function getConditionGlow(score: number) {
  if (score >= 90) return "0 0 30px rgba(16, 185, 129, 0.35)";
  if (score >= 75) return "0 0 30px rgba(34, 197, 94, 0.35)";
  if (score >= 60) return "0 0 30px rgba(234, 179, 8, 0.35)";
  if (score >= 40) return "0 0 30px rgba(249, 115, 22, 0.35)";
  return "0 0 30px rgba(239, 68, 68, 0.35)";
}

export function calculateUtilization(sanctioned: number, spent: number) {
  if (sanctioned <= 0) return 0;
  return Math.round((spent / sanctioned) * 100);
}

export function generateComplaintId() {
  const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `RW-2024-${randomPart}`;
}

export function getRouteAuthority(roadType: RoadType, state: string): Officer {
  const authorityByType: Record<RoadType, Officer> = {
    NH: {
      id: "nhai-default",
      name: "NHAI Regional Office",
      designation: "Regional Officer",
      department: "National Highways Authority of India",
      road_type: "NH",
      zone: `${state} Zone`,
      state,
      email: "support@nhai.gov.in",
      phone: "+91-1800-111-000",
      resolution_rate: 94,
      avg_resolution_days: 12,
    },
    SH: {
      id: "pwd-default",
      name: `${state} PWD Head Office`,
      designation: "Chief Engineer",
      department: "State Public Works Department",
      road_type: "SH",
      zone: `${state} State HQ`,
      state,
      email: "pwd@example.gov.in",
      phone: "+91-1800-222-000",
      resolution_rate: 88,
      avg_resolution_days: 18,
    },
    MDR: {
      id: "district-default",
      name: `${state} District Road Office`,
      designation: "Executive Engineer",
      department: "District Works Division",
      road_type: "MDR",
      zone: `${state} District Zone`,
      state,
      email: "districtroads@example.gov.in",
      phone: "+91-1800-333-000",
      resolution_rate: 84,
      avg_resolution_days: 22,
    },
    Village: {
      id: "panchayat-default",
      name: `${state} Panchayat Office`,
      designation: "Road Maintenance Officer",
      department: "Local Governance",
      road_type: "Village",
      zone: `${state} Panchayat Zone`,
      state,
      email: "panchayat@example.gov.in",
      phone: "+91-1800-444-000",
      resolution_rate: 79,
      avg_resolution_days: 26,
    },
  };

  return authorityByType[roadType];
}

export function truncateText(text: string, length: number) {
  if (text.length <= length) return text;
  return `${text.slice(0, Math.max(0, length - 1)).trim()}…`;
}

export function debounce<T extends (...args: never[]) => void>(fn: T, delay: number) {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  return (...args: Parameters<T>) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

export function formatDistance(km: number) {
  return `${km.toFixed(km >= 10 ? 0 : 1)} km`;
}

export function getSeverityColor(severity: Severity) {
  switch (severity) {
    case "Low":
      return "text-emerald-400 bg-emerald-400/10 border-emerald-400/20";
    case "Medium":
      return "text-yellow-400 bg-yellow-400/10 border-yellow-400/20";
    case "High":
      return "text-orange-400 bg-orange-400/10 border-orange-400/20";
    case "Critical":
      return "text-red-400 bg-red-400/10 border-red-400/20";
    default:
      return "text-slate-400 bg-slate-400/10 border-slate-400/20";
  }
}

export function isAnomalous(sanctioned: number, spent: number) {
  if (sanctioned <= 0) return false;
  const utilization = (spent / sanctioned) * 100;
  return utilization > 115 || utilization < 35;
}
