// Core type definitions for NWIR system - Enhanced with all fields

export type UserRole = "admin" | "employer" | "law_enforcement" | "worker"
export type VerificationStatus = "GREEN" | "YELLOW" | "RED"
export type WorkerStatus = "active" | "suspended" | "terminated" | "investigation_pending" | "fraud_suspected"
export type BackgroundCheckStatus = "pending" | "cleared" | "flagged" | "rejected"
export type PoliceVerificationStatus = "pending" | "cleared" | "flagged" | "rejected"
export type DeviceAttestationStatus = "verified" | "warning" | "compromised" | "unverified"
export type ContractStatus = "active" | "expired" | "terminated" | "pending"
export type TaskStatus = "assigned" | "in_progress" | "completed" | "cancelled"
export type IncidentType = "fraud" | "misconduct" | "safety" | "complaint" | "criminal"
export type IncidentSeverity = "low" | "medium" | "high" | "critical"
export type IncidentStatus = "open" | "investigating" | "resolved" | "dismissed"

export interface GeoLocation {
  lat: number
  lng: number
}

// Realtime delivery partner / worker types for mapping and streaming
export type RealtimeWorkerStatus = 'idle' | 'on_task' | 'offline' | 'alert'

export interface RealtimeTask {
  id: string
  title: string
  description?: string
  startedAt?: string
}

export interface DeliveryPartnerLocation {
  id: string // worker id
  enterpriseId: string
  name: string
  lat: number
  lng: number
  accuracy?: number // meters
  confidence?: number // 0-100
  phone?: string
  phoneVerified?: boolean
  photoUrl?: string
 rating?: number
  vehicle?: string
  lastActiveAt?: string
  totalDeliveries?: number
  trustScore?: number
  status: RealtimeWorkerStatus
  tasks?: RealtimeTask[]
  updatedAt: string
}

export interface User {
  id: string
  email: string
  passwordHash: string
  role: UserRole
  name: string
  phone?: string
  profilePhoto?: string
  isActive: boolean
  emailVerified: boolean
  twoFactorEnabled: boolean
  createdAt: Date
  lastLogin?: Date
  lastLoginIP?: string
  failedLoginAttempts: number
  lockedUntil?: Date
}

export interface Worker {
  workerId: string
  userId: string
  fullName: string
  dateOfBirth: string
  gender: "Male" | "Female" | "Other"
  phone: string
  email: string
  address: string
  city: string
  state: string
  pincode: string
  tokenizedAadhaarRef?: string
  virtualId?: string
  facialEmbeddingRef?: string
  photoUrl?: string
  trustScore: number
  operationalClearanceLevel: number // 0-5
  status: WorkerStatus
  backgroundCheckStatus: BackgroundCheckStatus
  policeVerificationStatus: PoliceVerificationStatus
  policeVerificationDate?: Date
  policeStation?: string
  firNumber?: string
  deviceIds: string[]
  employerIds: string[]
  totalDeliveries: number
  avgRating: number
  totalComplaints: number
  totalIncidents: number
  geofenceViolations: number
  trainingCompleted: boolean
  trainingDate?: Date
  bankAccountVerified: boolean
  panVerified: boolean
  createdAt: Date
  updatedAt: Date
  lastActiveAt?: Date
  lastLocation?: GeoLocation
}

export interface Employer {
  employerId: string
  userId: string
  companyName: string
  tradeName?: string
  registrationNumber: string // CIN
  gstin: string
  pan: string
  address: string
  city: string
  state: string
  pincode: string
  authorizedRoles: string[]
  isVerified: boolean
  verificationDate?: Date
  contactPerson: string
  contactEmail: string
  contactPhone: string
  totalWorkers: number
  activeWorkers: number
  logoUrl?: string
  industry: string
  createdAt: Date
  updatedAt: Date
}

export interface Contract {
  contractId: string
  workerId: string
  employerId: string
  workerName?: string
  employerName?: string
  status: ContractStatus
  type: string
  signedContractHash?: string
  signedContractUrl?: string
  salary?: number
  salaryFrequency?: "daily" | "weekly" | "monthly"
  workingHours?: string
  zone?: string
  startDate: Date
  endDate?: Date
  terminationReason?: string
  terminatedBy?: string
  renewalCount: number
  createdAt: Date
  updatedAt: Date
}

export interface Device {
  deviceId: string
  workerId: string
  imeiHash: string
  deviceModel: string
  manufacturer: string
  osVersion: string
  appVersion: string
  attestationStatus: DeviceAttestationStatus
  attestationDate?: Date
  isRooted: boolean
  isDeveloperMode: boolean
  lastSeenGeo?: GeoLocation
  lastSeen: Date
  registeredAt: Date
  isActive: boolean
}

export interface Task {
  taskId: string
  workerId: string
  workerName?: string
  employerId: string
  employerName?: string
  orderId?: string
  type: string
  customerName: string
  customerPhone: string
  customerAddress: string
  geoFence?: {
    center: GeoLocation
    radiusMeters: number
  }
  timeWindow?: {
    start: Date
    end: Date
  }
  status: TaskStatus
  startedAt?: Date
  completedAt?: Date
  rating?: number
  feedback?: string
  deliveryProofUrl?: string
  createdAt: Date
  updatedAt: Date
}

export interface Verification {
  requestId: string
  verifierId: string
  verifierName?: string
  verifierRole: UserRole
  verifierOrganization?: string
  workerId: string
  workerName?: string
  method: "qr_scan" | "id_lookup" | "biometric" | "manual"
  result: VerificationStatus
  reason?: string
  riskFlags: string[]
  trustScoreAtTime: number
  location?: GeoLocation
  locationName?: string
  deviceInfo?: string
  responseTimeMs: number
  timestamp: Date
}

export interface Incident {
  incidentId: string
  workerId: string
  workerName?: string
  reporterId: string
  reporterName?: string
  reporterType: "customer" | "employer" | "law_enforcement" | "system" | "public"
  type: IncidentType
  severity: IncidentSeverity
  title: string
  description: string
  attachments?: string[]
  evidenceUrls?: string[]
  location?: GeoLocation
  locationName?: string
  status: IncidentStatus
  assignedTo?: string
  assignedToName?: string
  resolution?: string
  escalatedTo?: string
  escalationReason?: string
  createdAt: Date
  updatedAt: Date
  resolvedAt?: Date
}

export interface AuditLog {
  logId: string
  actorId: string
  actorName?: string
  actorRole: UserRole
  action: string
  resource: string
  resourceId: string
  details?: Record<string, unknown>
  previousState?: Record<string, unknown>
  newState?: Record<string, unknown>
  ipAddress?: string
  userAgent?: string
  sessionId?: string
  timestamp: Date
}

export interface DashboardStats {
  totalWorkers: number
  activeWorkers: number
  suspendedWorkers: number
  newWorkersToday: number
  totalEmployers: number
  activeEmployers: number
  totalVerifications24h: number
  totalVerifications7d: number
  totalVerifications30d: number
  greenVerifications: number
  yellowVerifications: number
  redVerifications: number
  greenPercentage: number
  yellowPercentage: number
  redPercentage: number
  avgResponseTimeMs: number
  openIncidents: number
  criticalIncidents: number
  pendingBackgroundChecks: number
  pendingPoliceVerifications: number
  activeContracts: number
  expiringContracts: number
  activeTasks: number
  completedTasksToday: number
  systemHealth: "healthy" | "degraded" | "critical"
  lastUpdated: Date
}

export interface VerificationActivityData {
  time: string
  verifications: number
  green: number
  yellow: number
  red: number
}

export interface RiskDistributionData {
  name: string
  value: number
  color: string
  percentage: number
}

export interface Alert {
  id: string
  type: "critical" | "warning" | "info"
  title: string
  message: string
  resourceType: string
  resourceId: string
  timestamp: Date
  isRead: boolean
  actionUrl?: string
}

// Session management
export interface Session {
  sessionId: string
  userId: string
  userRole: UserRole
  token: string
  refreshToken: string
  ipAddress: string
  userAgent: string
  createdAt: Date
  expiresAt: Date
  lastActivity: Date
  isValid: boolean
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form types
export interface WorkerEnrollmentForm {
  fullName: string
  dateOfBirth: string
  gender: "Male" | "Female" | "Other"
  phone: string
  email: string
  address: string
  city: string
  state: string
  pincode: string
  aadhaarNumber: string
  panNumber?: string
  bankAccountNumber?: string
  ifscCode?: string
  photoFile?: File
  aadhaarFrontFile?: File
  aadhaarBackFile?: File
  consentGiven: boolean
}

export interface VerificationRequest {
  workerId?: string
  qrCode?: string
  method: "qr_scan" | "id_lookup" | "biometric"
  location?: GeoLocation
  verifierId: string
  verifierRole: UserRole
  deviceInfo?: string
}

export interface IncidentReport {
  workerId: string
  type: IncidentType
  severity: IncidentSeverity
  title: string
  description: string
  location?: GeoLocation
  attachments?: string[]
}
