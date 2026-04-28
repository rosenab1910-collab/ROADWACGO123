// User types
export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  role: 'citizen' | 'officer' | 'admin'
  state: string
  district: string
  language: Language
  theme: 'dark' | 'light'
  badges: Badge[]
  complaintsCount: number
  joinedAt: Date
  isVerified: boolean
}

export interface Badge {
  id: string
  name: string
  icon: string
  description: string
  earnedAt: Date
}

// Road types
export interface Road {
  id: string
  name: string
  type: RoadType
  state: string
  district: string
  length_km: number
  condition_score: number
  condition_label: ConditionLabel
  last_repair_date: string
  next_scheduled_repair: string
  contractor: Contractor
  construction_year: number
  total_lanes: number
  coordinates: Coordinates
  route_coordinates: [number, number][]
  condition_history: ConditionHistory[]
  budget: BudgetSummary
  issues_count: number
  images: string[]
  tags: string[]
}

export type RoadType = 'NH' | 'SH' | 'MDR' | 'Village'
export type ConditionLabel = 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Critical'

export interface Coordinates {
  lat: number
  lng: number
}

export interface ConditionHistory {
  month: string
  score: number
  event?: string
}

// Contractor types
export interface Contractor {
  id: string
  name: string
  contact: string
  email: string
  license: string
  rating: number
  projects_completed: number
  active_projects: number
  state: string
}

// Budget types
export interface Budget {
  id: string
  road_id: string
  road_name: string
  state: string
  district: string
  contractor_id: string
  sanctioned_amount: number
  spent_amount: number
  financial_year: string
  project_status: ProjectStatus
  data_source: string
  last_updated: string
  anomaly_flag: boolean
  anomaly_reason?: string
  releases: FundRelease[]
}

export type ProjectStatus = 'Completed' | 'In Progress' | 'Delayed' | 'Not Started'

export interface FundRelease {
  date: string
  amount: number
  purpose: string
}

export interface BudgetSummary {
  sanctioned: number
  spent: number
  utilization: number
}

export interface BudgetTrend {
  month: string
  sanctioned: number
  spent: number
  released: number
}

export interface BudgetFilterState {
  query: string
  states: string[]
  districts: string[]
  statuses: ProjectStatus[]
  anomalyOnly: boolean
  financialYear?: string
}

export interface BudgetStats {
  totalBudgets: number
  totalSanctioned: number
  totalSpent: number
  averageUtilization: number
  anomalyCount: number
  delayedCount: number
}

// Complaint types
export interface Complaint {
  id: string
  user_id: string
  road_id: string
  road_name: string
  road_type: RoadType
  location: ComplaintLocation
  issue_type: IssueType
  severity: Severity
  description: string
  photos: string[]
  status: ComplaintStatus
  routed_to: Officer
  timeline: ComplaintTimeline[]
  created_at: string
  resolved_at?: string
  resolution_rating?: number
  upvotes: number
}

export type IssueType =
  'Pothole' | 'Waterlogging' | 'No Lighting' |
  'Missing Signs' | 'Bad Construction' | 'Flooding' |
  'Overgrown' | 'Safety Hazard' | 'Wrong Design' | 'Other'

export type Severity = 'Low' | 'Medium' | 'High' | 'Critical'

export type ComplaintStatus =
  'Submitted' | 'Acknowledged' | 'Assigned' |
  'In Progress' | 'Resolved' | 'Rejected'

export interface ComplaintLocation {
  lat: number
  lng: number
  address: string
  state: string
  district: string
}

export interface ComplaintTimeline {
  status: ComplaintStatus
  timestamp: string
  officer?: string
  note?: string
  photo?: string
}

// Officer / Routing types
export interface Officer {
  id: string
  name: string
  designation: string
  department: string
  road_type: RoadType
  zone: string
  state: string
  email: string
  phone: string
  resolution_rate: number
  avg_resolution_days: number
}

// Emergency types
export interface EmergencyService {
  id: string
  name: string
  type: EmergencyType
  distance_km?: number
  eta_minutes?: number
  phone: string
  address: string
  coordinates: Coordinates
  is_24_7: boolean
  is_free: boolean
  specialization?: string[]
}

export type EmergencyType =
  'Trauma Centre' | 'Ambulance' |
  'Police' | 'Vehicle Rescue'

// Chat types
export type ChatActionType =
  | 'SEARCH_ROAD'
  | 'OPEN_COMPLAINT'
  | 'OPEN_EMERGENCY'
  | 'SHOW_BUDGET'
  | 'NAVIGATE'
  | 'SHOW_ROAD_CARD'
  | 'SHOW_BUDGET_CARD'
  | 'ANALYZE_IMAGE'
  | 'SHOW_EMERGENCY_NUMBERS'
  | 'FILE_RTI'
  | 'CALL_NUMBER'

export interface ChatAction {
  type: ChatActionType
  data?: string
}

export type ChatRichContentType =
  | 'road_card'
  | 'budget_card'
  | 'emergency_card'
  | 'complaint_form'
  | 'number_list'
  | 'steps_list'

export interface ChatRichContent {
  type: ChatRichContentType
  data: unknown
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  language: Language
  isStreaming?: boolean
  action?: ChatAction
  richContent?: ChatRichContent
  suggestions?: string[]
}

// Language types
export type Language = 'en' | 'hi' | 'ta' | 'te' | 'bn' | 'mr'
