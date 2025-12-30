import type { Worker, Employer, Contract, Verification, Incident, Task, DashboardStats, AuditLog } from "./types"

// Mock data for development - replace with MongoDB queries

export const mockDashboardStats: Partial<DashboardStats> = {
  totalWorkers: 1247893,
  activeWorkers: 984521,
  totalVerifications24h: 89432,
  totalVerifications7d: 584932,
  greenVerifications: 72,
  yellowVerifications: 21,
  redVerifications: 7,
  openIncidents: 342,
  pendingBackgroundChecks: 1893,
}

export const mockWorkers: Partial<Worker>[] = [
  {
    workerId: "NWIR-2024-001234",
    userId: "usr_001",
    tokenizedAadhaarRef: "TKN-XXXX-XXXX-1234",
    trustScore: 92,
    operationalClearanceLevel: 3,
    status: "active",
    backgroundCheckStatus: "cleared",
    deviceIds: ["dev_001"],
    employerIds: ["emp_001", "emp_002"],
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-12-10"),
  },
  {
    workerId: "NWIR-2024-005678",
    userId: "usr_002",
    tokenizedAadhaarRef: "TKN-XXXX-XXXX-5678",
    trustScore: 45,
    operationalClearanceLevel: 1,
    status: "investigation_pending",
    backgroundCheckStatus: "flagged",
    deviceIds: ["dev_002"],
    employerIds: ["emp_003"],
    createdAt: new Date("2024-03-20"),
    updatedAt: new Date("2024-12-09"),
  },
  {
    workerId: "NWIR-2024-009012",
    userId: "usr_003",
    trustScore: 78,
    operationalClearanceLevel: 2,
    status: "active",
    backgroundCheckStatus: "cleared",
    deviceIds: ["dev_003"],
    employerIds: ["emp_001"],
    createdAt: new Date("2024-06-01"),
    updatedAt: new Date("2024-12-11"),
  },
]

export const mockEmployers: Partial<Employer>[] = [
  {
    employerId: "emp_001",
    userId: "usr_emp_001",
    companyName: "Zomato",
    registrationNumber: "CIN-U74999KA2010PTC054392",
    authorizedRoles: ["delivery_partner"],
    isVerified: true,
    createdAt: new Date("2023-01-01"),
  },
  {
    employerId: "emp_002",
    userId: "usr_emp_002",
    companyName: "Swiggy",
    registrationNumber: "CIN-U93030KA2014PTC073434",
    authorizedRoles: ["delivery_partner"],
    isVerified: true,
    createdAt: new Date("2023-02-15"),
  },
  {
    employerId: "emp_003",
    userId: "usr_emp_003",
    companyName: "Amazon India",
    registrationNumber: "CIN-U51909KA2010PTC054312",
    authorizedRoles: ["delivery_associate", "warehouse_associate"],
    isVerified: true,
    createdAt: new Date("2023-01-10"),
  },
]

export const mockContracts: Partial<Contract>[] = [
  {
    contractId: "con_001",
    workerId: "NWIR-2024-001234",
    employerId: "emp_001",
    status: "active",
    signedContractHash: "sha256_abc123...",
    startDate: new Date("2024-01-15"),
  },
  {
    contractId: "con_002",
    workerId: "NWIR-2024-001234",
    employerId: "emp_002",
    status: "active",
    signedContractHash: "sha256_def456...",
    startDate: new Date("2024-06-01"),
  },
]

export const mockVerifications: Partial<Verification>[] = [
  {
    requestId: "ver_001",
    verifierId: "usr_security_001",
    verifierRole: "law_enforcement",
    workerId: "NWIR-2024-001234",
    result: "GREEN",
    reason: "Identity verified, active contract with Zomato",
    location: { lat: 28.6139, lng: 77.209 },
    timestamp: new Date("2024-12-11T10:30:00"),
  },
  {
    requestId: "ver_002",
    verifierId: "usr_security_002",
    verifierRole: "employer",
    workerId: "NWIR-2024-005678",
    result: "YELLOW",
    reason: "Background check pending review",
    location: { lat: 19.076, lng: 72.8777 },
    timestamp: new Date("2024-12-11T09:15:00"),
  },
  {
    requestId: "ver_003",
    verifierId: "usr_police_001",
    verifierRole: "law_enforcement",
    workerId: "NWIR-2024-009012",
    result: "GREEN",
    timestamp: new Date("2024-12-11T08:45:00"),
  },
]

export const mockIncidents: Partial<Incident>[] = [
  {
    incidentId: "inc_001",
    workerId: "NWIR-2024-005678",
    reporterId: "usr_customer_001",
    type: "complaint",
    severity: "medium",
    description: "Delivery personnel was rude and delayed",
    status: "investigating",
    createdAt: new Date("2024-12-10"),
  },
  {
    incidentId: "inc_002",
    workerId: "NWIR-2024-005678",
    reporterId: "usr_emp_003",
    type: "fraud",
    severity: "high",
    description: "Suspected package tampering reported",
    status: "open",
    createdAt: new Date("2024-12-09"),
  },
]

export const mockTasks: Partial<Task>[] = [
  {
    taskId: "task_001",
    workerId: "NWIR-2024-001234",
    employerId: "emp_001",
    orderId: "ORD-ZMT-123456",
    geoFence: {
      center: { lat: 28.6139, lng: 77.209 },
      radiusMeters: 500,
    },
    timeWindow: {
      start: new Date("2024-12-11T10:00:00"),
      end: new Date("2024-12-11T10:30:00"),
    },
    status: "completed",
    createdAt: new Date("2024-12-11T09:45:00"),
  },
]

export const mockAuditLogs: AuditLog[] = [
  {
    logId: "log_001",
    actorId: "usr_admin_001",
    actorRole: "admin",
    action: "WORKER_STATUS_UPDATE",
    resource: "worker",
    resourceId: "NWIR-2024-005678",
    details: { previousStatus: "active", newStatus: "investigation_pending" },
    ipAddress: "192.168.1.100",
    timestamp: new Date("2024-12-11T10:00:00"),
  },
  {
    logId: "log_002",
    actorId: "usr_police_001",
    actorRole: "law_enforcement",
    action: "VERIFICATION_REQUEST",
    resource: "verification",
    resourceId: "ver_001",
    details: { workerId: "NWIR-2024-001234", result: "GREEN" },
    timestamp: new Date("2024-12-11T10:30:00"),
  },
]

export const recentVerificationActivity = [
  { time: "00:00", verifications: 1234 },
  { time: "02:00", verifications: 892 },
  { time: "04:00", verifications: 543 },
  { time: "06:00", verifications: 1876 },
  { time: "08:00", verifications: 4532 },
  { time: "10:00", verifications: 6789 },
  { time: "12:00", verifications: 8934 },
  { time: "14:00", verifications: 7654 },
  { time: "16:00", verifications: 5432 },
  { time: "18:00", verifications: 6123 },
  { time: "20:00", verifications: 4321 },
  { time: "22:00", verifications: 2345 },
]

export const riskDistributionData = [
  { name: "Low Risk (0-30)", value: 124893, color: "#10b981" },
  { name: "Medium Risk (31-60)", value: 89432, color: "#f59e0b" },
  { name: "High Risk (61-100)", value: 23412, color: "#ef4444" },
]

export const workersByStatusData = [
  { status: "Active", count: 984521, color: "#10b981" },
  { status: "Suspended", count: 12432, color: "#f59e0b" },
  { status: "Investigation", count: 8934, color: "#ef4444" },
  { status: "Terminated", count: 242006, color: "#64748b" },
]

export const mockOnboardingRequests = [
  {
    id: "OB-2024-001",
    workerId: "NWIR-2024-025567",
    name: "Suresh Yadav",
    phone: "+91 98123 45678",
    trustScore: 72,
    backgroundCheck: "cleared",
    submittedDate: new Date("2024-12-10"),
    status: "pending_approval",
  },
]

// Mock delivery partner locations across India for map/dev
import type { DeliveryPartnerLocation } from "./types"

const sampleCities = [
  { name: "New Delhi", lat: 28.6139, lng: 77.2090 },
  { name: "Mumbai", lat: 19.0760, lng: 72.8777 },
  { name: "Bengaluru", lat: 12.9716, lng: 77.5946 },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639 },
  { name: "Chennai", lat: 13.0827, lng: 80.2707 },
  { name: "Hyderabad", lat: 17.3850, lng: 78.4867 },
  { name: "Pune", lat: 18.5204, lng: 73.8567 },
  { name: "Ahmedabad", lat: 23.0225, lng: 72.5714 },
  { name: "Jaipur", lat: 26.9124, lng: 75.7873 },
]

function jitter(n: number, r = 0.5) {
  return n + (Math.random() - 0.5) * r
}

export function generateMockDeliveryPartners(enterpriseId: string, count = 120): DeliveryPartnerLocation[] {
  const arr: DeliveryPartnerLocation[] = []
  for (let i = 0; i < count; i++) {
    const city = sampleCities[i % sampleCities.length]
    arr.push({
      id: `dp_${enterpriseId}_${i}`,
      enterpriseId,
      name: `DP ${i}`,
      lat: jitter(city.lat, 0.8),
      lng: jitter(city.lng, 0.8),
      accuracy: Math.round(50 + Math.random() * 100),
      confidence: Math.round(50 + Math.random() * 50),
      // enriched profile fields
      phone: `+91 9${Math.floor(100000000 + Math.random() * 900000000)}`,
      phoneVerified: Math.random() > 0.12,
      photoUrl: `https://i.pravatar.cc/150?img=${10 + (i % 60)}`,
      rating: Math.round((3 + Math.random() * 2) * 10) / 10,
      vehicle: ['bike', 'bicycle', 'car', 'van'][Math.floor(Math.random() * 4)],
      lastActiveAt: new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60)).toISOString(),
      totalDeliveries: Math.floor(10 + Math.random() * 10000),
      trustScore: Math.round(40 + Math.random() * 60),
      status: Math.random() > 0.05 ? (Math.random() > 0.3 ? 'on_task' : 'idle') : 'alert',
      tasks: Math.random() > 0.4 ? [{ id: `t_${i}`, title: 'Delivery', startedAt: new Date().toISOString() }] : [],
      updatedAt: new Date().toISOString(),
    })
  }
  return arr
}

export const sampleDeliveryPartners = generateMockDeliveryPartners('emp_001', 80)
