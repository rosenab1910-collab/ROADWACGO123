import type { RoadType, Severity, ComplaintStatus, Language } from "@/types";

export type CommunityView = "feed" | "map" | "trending";

export interface CommunityIssue {
  id: string;
  userId: string;
  userName: string;
  userBadge?: string;
  road_name: string;
  road_type: RoadType;
  location: string;
  issue_type: string;
  severity: Severity;
  description: string;
  photos: string[];
  aiAnalysis?: string;
  upvotes: number;
  confirmCount: number;
  commentCount: number;
  status: ComplaintStatus | "Open";
  timeAgo: string;
  userUpvoted: boolean;
  tags: string[];
  state: string;
  district: string;
}

export interface CommunityComment {
  id: string;
  userName: string;
  text: string;
  timeAgo: string;
  isOfficer?: boolean;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  location: string;
  reportsCount: number;
  resolvedCount: number;
  points: number;
  badges: string[];
  rank: number;
}

export interface CommunityFiltersState {
  filter: string;
  type: string;
  severity: string;
  state: string;
  view: CommunityView;
  language: Language;
}
