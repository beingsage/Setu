// Complete MongoDB-compatible Database Service Layer
// For v0 demo: In-memory storage that mirrors MongoDB structure
// Replace with actual MongoDB/Mongoose in production

import type {
  User,
  Worker,
  Employer,
  Contract,
  Device,
  Task,
  Verification,
  Incident,
  AuditLog,
  DashboardStats,
  Alert,
  Session,
  GeoLocation,
} from "./types"
import bcrypt from "bcryptjs"

// Simulated MongoDB ObjectId generator
function generateId(prefix: string): string {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 8)
  return `${prefix}-${timestamp}-${random}`.toUpperCase()
}

function generateWorkerId(): string {
  const year = new Date().getFullYear()
  const random = Math.floor(100000 + Math.random() * 900000)
  return `NWIR-${year}-${random}`
}

// In-Memory Database Store (MongoDB-compatible structure)
class DatabaseStore {
  users: Map<string, User> = new Map()
  workers: Map<string, Worker> = new Map()
  employers: Map<string, Employer> = new Map()
  contracts: Map<string, Contract> = new Map()
  devices: Map<string, Device> = new Map()
  tasks: Map<string, Task> = new Map()
  verifications: Map<string, Verification> = new Map()
  incidents: Map<string, Incident> = new Map()
  auditLogs: Map<string, AuditLog> = new Map()
  alerts: Map<string, Alert> = new Map()
  sessions: Map<string, Session> = new Map()

  constructor() {
    this.seedData()
  }

  private async seedData() {
    // Seed Admin User
    const adminPassword = await bcrypt.hash("admin123", 10)
    this.users.set("usr_admin_001", {
      id: "usr_admin_001",
      email: "admin@nwir.gov.in",
      passwordHash: adminPassword,
      role: "admin",
      name: "System Administrator",
      phone: "+91-11-23456789",
      isActive: true,
      emailVerified: true,
      twoFactorEnabled: true,
      createdAt: new Date("2024-01-01"),
      lastLogin: new Date(),
      failedLoginAttempts: 0,
    })

    // Seed Employer Users
    const empPassword = await bcrypt.hash("employer123", 10)
    this.users.set("usr_emp_001", {
      id: "usr_emp_001",
      email: "hr@zomato.com",
      passwordHash: empPassword,
      role: "employer",
      name: "Zomato HR Manager",
      phone: "+91-124-4567890",
      isActive: true,
      emailVerified: true,
      twoFactorEnabled: false,
      createdAt: new Date("2024-01-15"),
      failedLoginAttempts: 0,
    })

    this.users.set("usr_emp_002", {
      id: "usr_emp_002",
      email: "hr@swiggy.com",
      passwordHash: empPassword,
      role: "employer",
      name: "Swiggy Operations",
      isActive: true,
      emailVerified: true,
      twoFactorEnabled: false,
      createdAt: new Date("2024-02-01"),
      failedLoginAttempts: 0,
    })

    // Seed Law Enforcement User
    const policePassword = await bcrypt.hash("police123", 10)
    this.users.set("usr_police_001", {
      id: "usr_police_001",
      email: "inspector@delhipolice.gov.in",
      passwordHash: policePassword,
      role: "law_enforcement",
      name: "Inspector Rajesh Sharma",
      phone: "+91-11-23456700",
      isActive: true,
      emailVerified: true,
      twoFactorEnabled: true,
      createdAt: new Date("2024-03-01"),
      failedLoginAttempts: 0,
    })

    // Seed Worker Users
    const workerPassword = await bcrypt.hash("worker123", 10)
    this.users.set("usr_worker_001", {
      id: "usr_worker_001",
      email: "rajesh.kumar@gmail.com",
      passwordHash: workerPassword,
      role: "worker",
      name: "Rajesh Kumar",
      phone: "+91-9123456780",
      isActive: true,
      emailVerified: true,
      twoFactorEnabled: false,
      createdAt: new Date("2024-01-20"),
      failedLoginAttempts: 0,
    })

    // Seed Employers
    this.employers.set("EMP-ZMT-001", {
      employerId: "EMP-ZMT-001",
      userId: "usr_emp_001",
      companyName: "Zomato Limited",
      tradeName: "Zomato",
      registrationNumber: "CIN-U74999KA2010PTC054392",
      gstin: "29AABCU9603R1ZM",
      pan: "AABCU9603R",
      address: "Ground Floor, 12A, Sector 18",
      city: "Gurgaon",
      state: "Haryana",
      pincode: "122015",
      authorizedRoles: ["delivery_partner", "rider"],
      isVerified: true,
      verificationDate: new Date("2024-01-16"),
      contactPerson: "Rahul Verma",
      contactEmail: "hr@zomato.com",
      contactPhone: "+91-124-4567890",
      totalWorkers: 45000,
      activeWorkers: 38500,
      industry: "Food Delivery",
      createdAt: new Date("2024-01-15"),
      updatedAt: new Date(),
    })

    this.employers.set("EMP-SWG-001", {
      employerId: "EMP-SWG-001",
      userId: "usr_emp_002",
      companyName: "Bundl Technologies Private Limited",
      tradeName: "Swiggy",
      registrationNumber: "CIN-U93030KA2014PTC073434",
      gstin: "29AADCB2230M1ZM",
      pan: "AADCB2230M",
      address: "Embassy Tech Village, Block J",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560103",
      authorizedRoles: ["delivery_partner", "instamart_picker"],
      isVerified: true,
      verificationDate: new Date("2024-02-02"),
      contactPerson: "Priya Nair",
      contactEmail: "hr@swiggy.com",
      contactPhone: "+91-80-45678901",
      totalWorkers: 52000,
      activeWorkers: 44000,
      industry: "Food & Grocery Delivery",
      createdAt: new Date("2024-02-01"),
      updatedAt: new Date(),
    })

    this.employers.set("EMP-AMZ-001", {
      employerId: "EMP-AMZ-001",
      userId: "usr_emp_003",
      companyName: "Amazon Seller Services Pvt Ltd",
      tradeName: "Amazon India",
      registrationNumber: "CIN-U51909KA2010PTC054312",
      gstin: "29AABCU9603R1ZN",
      pan: "AABCU9603R",
      address: "Brigade Gateway, 8th Floor",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560055",
      authorizedRoles: ["delivery_associate", "warehouse_associate"],
      isVerified: true,
      contactPerson: "Amit Singh",
      contactEmail: "hr@amazon.in",
      contactPhone: "+91-80-67890123",
      totalWorkers: 120000,
      activeWorkers: 98000,
      industry: "E-commerce",
      createdAt: new Date("2024-01-10"),
      updatedAt: new Date(),
    })

    this.employers.set("EMP-SBI-001", {
      employerId: "EMP-SBI-001",
      userId: "usr_emp_005",
      companyName: "State Bank of India",
      tradeName: "SBI",
      registrationNumber: "CIN-L65191MH1955GOI002810",
      gstin: "27AAACS9082N1ZN",
      pan: "AAACS9082N",
      address: "State Bank Bhavan, Madame Cama Road",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400021",
      authorizedRoles: ["bc_agent", "aeps_agent", "csp_operator"],
      isVerified: true,
      contactPerson: "Suresh Kumar",
      contactEmail: "bcagent@sbi.co.in",
      contactPhone: "+91-22-22740841",
      totalWorkers: 85000,
      activeWorkers: 78000,
      industry: "Banking - BC Agents",
      createdAt: new Date("2024-02-15"),
      updatedAt: new Date(),
    })

    // Seed Workers
    this.workers.set("NWIR-2024-001234", {
      workerId: "NWIR-2024-001234",
      userId: "usr_worker_001",
      fullName: "Rajesh Kumar",
      dateOfBirth: "1992-05-15",
      gender: "Male",
      phone: "+91-9123456780",
      email: "rajesh.kumar@gmail.com",
      address: "45, MG Road, Sector 18",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110001",
      tokenizedAadhaarRef: "TKN-XXXX-XXXX-4321",
      virtualId: "VID-8765-XXXX-XXXX-4321",
      facialEmbeddingRef: "FE-SHA256-abc123def456",
      photoUrl: "/indian-man-professional-portrait.png",
      trustScore: 92,
      operationalClearanceLevel: 3,
      status: "active",
      backgroundCheckStatus: "cleared",
      policeVerificationStatus: "cleared",
      policeVerificationDate: new Date("2024-01-25"),
      policeStation: "Sector 18 PS, Delhi",
      deviceIds: ["DEV-001"],
      employerIds: ["EMP-ZMT-001", "EMP-SWG-001"],
      totalDeliveries: 2847,
      avgRating: 4.8,
      totalComplaints: 2,
      totalIncidents: 0,
      geofenceViolations: 1,
      trainingCompleted: true,
      trainingDate: new Date("2024-01-22"),
      bankAccountVerified: true,
      panVerified: true,
      createdAt: new Date("2024-01-20"),
      updatedAt: new Date(),
      lastActiveAt: new Date(),
      lastLocation: { lat: 28.6139, lng: 77.209 },
    })

    this.workers.set("NWIR-2024-005678", {
      workerId: "NWIR-2024-005678",
      userId: "usr_worker_002",
      fullName: "Amit Singh",
      dateOfBirth: "1988-11-22",
      gender: "Male",
      phone: "+91-9876543210",
      email: "amit.singh@gmail.com",
      address: "12, Nehru Nagar",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      tokenizedAadhaarRef: "TKN-XXXX-XXXX-8765",
      virtualId: "VID-4321-XXXX-XXXX-8765",
      facialEmbeddingRef: "FE-SHA256-xyz789ghi012",
      photoUrl: "/indian-man-portrait.png",
      trustScore: 45,
      operationalClearanceLevel: 1,
      status: "investigation_pending",
      backgroundCheckStatus: "flagged",
      policeVerificationStatus: "pending",
      deviceIds: ["DEV-002"],
      employerIds: ["EMP-AMZ-001"],
      totalDeliveries: 856,
      avgRating: 3.2,
      totalComplaints: 8,
      totalIncidents: 2,
      geofenceViolations: 5,
      trainingCompleted: true,
      trainingDate: new Date("2024-03-22"),
      bankAccountVerified: true,
      panVerified: false,
      createdAt: new Date("2024-03-20"),
      updatedAt: new Date("2024-12-09"),
      lastActiveAt: new Date(Date.now() - 3600000),
      lastLocation: { lat: 19.076, lng: 72.8777 },
    })

    this.workers.set("NWIR-2024-009012", {
      workerId: "NWIR-2024-009012",
      userId: "usr_worker_003",
      fullName: "Priya Sharma",
      dateOfBirth: "1995-07-10",
      gender: "Female",
      phone: "+91-9234567890",
      email: "priya.sharma@gmail.com",
      address: "78, Gandhi Road",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
      tokenizedAadhaarRef: "TKN-XXXX-XXXX-3456",
      virtualId: "VID-9012-XXXX-XXXX-3456",
      facialEmbeddingRef: "FE-SHA256-lmn345opq678",
      photoUrl: "/indian-woman-professional.png",
      trustScore: 78,
      operationalClearanceLevel: 2,
      status: "active",
      backgroundCheckStatus: "cleared",
      policeVerificationStatus: "cleared",
      policeVerificationDate: new Date("2024-06-15"),
      policeStation: "Koramangala PS, Bangalore",
      deviceIds: ["DEV-003"],
      employerIds: ["EMP-ZMT-001"],
      totalDeliveries: 1234,
      avgRating: 4.5,
      totalComplaints: 3,
      totalIncidents: 0,
      geofenceViolations: 2,
      trainingCompleted: true,
      trainingDate: new Date("2024-06-05"),
      bankAccountVerified: true,
      panVerified: true,
      createdAt: new Date("2024-06-01"),
      updatedAt: new Date(),
      lastActiveAt: new Date(),
      lastLocation: { lat: 12.9716, lng: 77.5946 },
    })

    this.workers.set("NWIR-2024-003456", {
      workerId: "NWIR-2024-003456",
      userId: "usr_worker_004",
      fullName: "Mohammed Irfan",
      dateOfBirth: "1990-03-25",
      gender: "Male",
      phone: "+91-9345678901",
      email: "irfan.m@gmail.com",
      address: "23, MG Road",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500001",
      tokenizedAadhaarRef: "TKN-XXXX-XXXX-7890",
      virtualId: "VID-3456-XXXX-XXXX-7890",
      facialEmbeddingRef: "FE-SHA256-rst901uvw234",
      photoUrl: "/indian-man-smiling-portrait.png",
      trustScore: 88,
      operationalClearanceLevel: 3,
      status: "active",
      backgroundCheckStatus: "cleared",
      policeVerificationStatus: "cleared",
      policeVerificationDate: new Date("2024-04-20"),
      policeStation: "Abids PS, Hyderabad",
      deviceIds: ["DEV-004"],
      employerIds: ["EMP-SBI-001"],
      totalDeliveries: 0,
      avgRating: 4.7,
      totalComplaints: 1,
      totalIncidents: 0,
      geofenceViolations: 0,
      trainingCompleted: true,
      trainingDate: new Date("2024-04-18"),
      bankAccountVerified: true,
      panVerified: true,
      createdAt: new Date("2024-04-15"),
      updatedAt: new Date(),
      lastActiveAt: new Date(),
      lastLocation: { lat: 17.385, lng: 78.4867 },
    })

    this.workers.set("NWIR-2024-007890", {
      workerId: "NWIR-2024-007890",
      userId: "usr_worker_005",
      fullName: "Sunita Devi",
      dateOfBirth: "1985-09-18",
      gender: "Female",
      phone: "+91-9456789012",
      email: "sunita.devi@gmail.com",
      address: "56, Lal Bagh",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600001",
      tokenizedAadhaarRef: "TKN-XXXX-XXXX-1234",
      virtualId: "VID-7890-XXXX-XXXX-1234",
      photoUrl: "/indian-woman-portrait.png",
      trustScore: 15,
      operationalClearanceLevel: 0,
      status: "suspended",
      backgroundCheckStatus: "rejected",
      policeVerificationStatus: "flagged",
      firNumber: "FIR/2024/CH/00456",
      deviceIds: ["DEV-005"],
      employerIds: [],
      totalDeliveries: 234,
      avgRating: 2.1,
      totalComplaints: 15,
      totalIncidents: 3,
      geofenceViolations: 12,
      trainingCompleted: false,
      bankAccountVerified: false,
      panVerified: false,
      createdAt: new Date("2024-02-10"),
      updatedAt: new Date("2024-11-15"),
      lastActiveAt: new Date("2024-11-15"),
      lastLocation: { lat: 13.0827, lng: 80.2707 },
    })

    // Seed more workers for realistic data
    for (let i = 1; i <= 20; i++) {
      const workerId = generateWorkerId()
      const statuses: Worker["status"][] = [
        "active",
        "active",
        "active",
        "active",
        "suspended",
        "investigation_pending",
      ]
      const bgStatuses: Worker["backgroundCheckStatus"][] = ["cleared", "cleared", "cleared", "pending", "flagged"]
      const cities = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Pune", "Kolkata", "Ahmedabad"]
      const states = [
        "Delhi",
        "Maharashtra",
        "Karnataka",
        "Tamil Nadu",
        "Telangana",
        "Maharashtra",
        "West Bengal",
        "Gujarat",
      ]
      const employers = ["EMP-ZMT-001", "EMP-SWG-001", "EMP-AMZ-001", "EMP-SBI-001"]

      this.workers.set(workerId, {
        workerId,
        userId: `usr_worker_${100 + i}`,
        fullName: `Worker ${i}`,
        dateOfBirth: `199${i % 9}-0${(i % 9) + 1}-${10 + (i % 20)}`,
        gender: i % 3 === 0 ? "Female" : "Male",
        phone: `+91-9${100000000 + i}`,
        email: `worker${i}@example.com`,
        address: `${i * 10}, Street ${i}`,
        city: cities[i % cities.length],
        state: states[i % states.length],
        pincode: `${100000 + i * 100}`,
        tokenizedAadhaarRef: `TKN-XXXX-XXXX-${1000 + i}`,
        virtualId: `VID-${1000 + i}-XXXX-XXXX-${2000 + i}`,
        photoUrl: `/placeholder.svg?height=200&width=200&query=indian ${i % 3 === 0 ? "woman" : "man"} portrait ${i}`,
        trustScore: 40 + Math.floor(Math.random() * 55),
        operationalClearanceLevel: Math.floor(Math.random() * 4),
        status: statuses[Math.floor(Math.random() * statuses.length)],
        backgroundCheckStatus: bgStatuses[Math.floor(Math.random() * bgStatuses.length)],
        policeVerificationStatus: bgStatuses[Math.floor(Math.random() * bgStatuses.length)] as any,
        deviceIds: [`DEV-${100 + i}`],
        employerIds: [employers[Math.floor(Math.random() * employers.length)]],
        totalDeliveries: Math.floor(Math.random() * 3000),
        avgRating: 3 + Math.random() * 2,
        totalComplaints: Math.floor(Math.random() * 10),
        totalIncidents: Math.floor(Math.random() * 3),
        geofenceViolations: Math.floor(Math.random() * 5),
        trainingCompleted: Math.random() > 0.2,
        bankAccountVerified: Math.random() > 0.1,
        panVerified: Math.random() > 0.3,
        createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(),
        lastActiveAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
        lastLocation: { lat: 20 + Math.random() * 10, lng: 72 + Math.random() * 15 },
      })
    }

    // Seed Contracts
    this.contracts.set("CON-2024-001", {
      contractId: "CON-2024-001",
      workerId: "NWIR-2024-001234",
      employerId: "EMP-ZMT-001",
      workerName: "Rajesh Kumar",
      employerName: "Zomato Limited",
      status: "active",
      type: "delivery_partner",
      signedContractHash: "SHA256-contract-hash-001",
      salary: 18000,
      salaryFrequency: "monthly",
      workingHours: "8:00 AM - 8:00 PM",
      zone: "North Delhi",
      startDate: new Date("2024-01-20"),
      endDate: new Date("2025-01-19"),
      renewalCount: 0,
      createdAt: new Date("2024-01-20"),
      updatedAt: new Date(),
    })

    this.contracts.set("CON-2024-002", {
      contractId: "CON-2024-002",
      workerId: "NWIR-2024-001234",
      employerId: "EMP-SWG-001",
      workerName: "Rajesh Kumar",
      employerName: "Swiggy",
      status: "active",
      type: "delivery_partner",
      signedContractHash: "SHA256-contract-hash-002",
      salary: 500,
      salaryFrequency: "daily",
      workingHours: "6:00 PM - 11:00 PM",
      zone: "South Delhi",
      startDate: new Date("2024-06-01"),
      endDate: new Date("2025-05-31"),
      renewalCount: 0,
      createdAt: new Date("2024-06-01"),
      updatedAt: new Date(),
    })

    this.contracts.set("CON-2024-003", {
      contractId: "CON-2024-003",
      workerId: "NWIR-2024-009012",
      employerId: "EMP-ZMT-001",
      workerName: "Priya Sharma",
      employerName: "Zomato Limited",
      status: "active",
      type: "delivery_partner",
      salary: 16000,
      salaryFrequency: "monthly",
      zone: "Bangalore Central",
      startDate: new Date("2024-06-15"),
      endDate: new Date("2025-06-14"),
      renewalCount: 0,
      createdAt: new Date("2024-06-15"),
      updatedAt: new Date(),
    })

    this.contracts.set("CON-2024-004", {
      contractId: "CON-2024-004",
      workerId: "NWIR-2024-003456",
      employerId: "EMP-SBI-001",
      workerName: "Mohammed Irfan",
      employerName: "State Bank of India",
      status: "active",
      type: "bc_agent",
      salary: 25000,
      salaryFrequency: "monthly",
      zone: "Hyderabad Rural",
      startDate: new Date("2024-04-20"),
      endDate: new Date("2025-04-19"),
      renewalCount: 0,
      createdAt: new Date("2024-04-20"),
      updatedAt: new Date(),
    })

    // Seed Devices
    this.devices.set("DEV-001", {
      deviceId: "DEV-001",
      workerId: "NWIR-2024-001234",
      imeiHash: "SHA256-IMEI-865432109876543",
      deviceModel: "Samsung Galaxy A54",
      manufacturer: "Samsung",
      osVersion: "Android 14",
      appVersion: "2.4.1",
      attestationStatus: "verified",
      attestationDate: new Date("2024-12-01"),
      isRooted: false,
      isDeveloperMode: false,
      lastSeenGeo: { lat: 28.6139, lng: 77.209 },
      lastSeen: new Date(),
      registeredAt: new Date("2024-01-20"),
      isActive: true,
    })

    this.devices.set("DEV-002", {
      deviceId: "DEV-002",
      workerId: "NWIR-2024-005678",
      imeiHash: "SHA256-IMEI-123456789012345",
      deviceModel: "Redmi Note 12",
      manufacturer: "Xiaomi",
      osVersion: "Android 13",
      appVersion: "2.3.0",
      attestationStatus: "warning",
      isRooted: false,
      isDeveloperMode: true,
      lastSeenGeo: { lat: 19.076, lng: 72.8777 },
      lastSeen: new Date(Date.now() - 3600000),
      registeredAt: new Date("2024-03-20"),
      isActive: true,
    })

    // Seed Tasks
    this.tasks.set("TASK-2024-001", {
      taskId: "TASK-2024-001",
      workerId: "NWIR-2024-001234",
      workerName: "Rajesh Kumar",
      employerId: "EMP-ZMT-001",
      employerName: "Zomato",
      orderId: "ZMT-ORD-789456",
      type: "food_delivery",
      customerName: "Amit Verma",
      customerPhone: "+91-98765XXXXX",
      customerAddress: "45, Connaught Place, New Delhi 110001",
      geoFence: { center: { lat: 28.6315, lng: 77.2167 }, radiusMeters: 200 },
      timeWindow: { start: new Date(), end: new Date(Date.now() + 1800000) },
      status: "in_progress",
      startedAt: new Date(Date.now() - 900000),
      createdAt: new Date(Date.now() - 900000),
      updatedAt: new Date(),
    })

    this.tasks.set("TASK-2024-002", {
      taskId: "TASK-2024-002",
      workerId: "NWIR-2024-001234",
      workerName: "Rajesh Kumar",
      employerId: "EMP-ZMT-001",
      employerName: "Zomato",
      orderId: "ZMT-ORD-789457",
      type: "food_delivery",
      customerName: "Sneha Gupta",
      customerPhone: "+91-87654XXXXX",
      customerAddress: "78, Saket, New Delhi 110017",
      geoFence: { center: { lat: 28.5245, lng: 77.2066 }, radiusMeters: 200 },
      timeWindow: { start: new Date(Date.now() + 1800000), end: new Date(Date.now() + 3600000) },
      status: "assigned",
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    this.tasks.set("TASK-2024-003", {
      taskId: "TASK-2024-003",
      workerId: "NWIR-2024-003456",
      workerName: "Mohammed Irfan",
      employerId: "EMP-SBI-001",
      employerName: "SBI",
      orderId: "SBI-AEPS-123456",
      type: "aeps_transaction",
      customerName: "Ramesh (Village Customer)",
      customerPhone: "+91-76543XXXXX",
      customerAddress: "Gram Panchayat Office, Mehrauli, Delhi",
      geoFence: { center: { lat: 28.5177, lng: 77.1749 }, radiusMeters: 500 },
      timeWindow: { start: new Date(), end: new Date(Date.now() + 7200000) },
      status: "in_progress",
      startedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    // Seed more tasks for history
    for (let i = 1; i <= 10; i++) {
      const taskId = `TASK-2024-${100 + i}`
      this.tasks.set(taskId, {
        taskId,
        workerId: "NWIR-2024-001234",
        workerName: "Rajesh Kumar",
        employerId: "EMP-ZMT-001",
        employerName: "Zomato",
        orderId: `ZMT-ORD-${700000 + i}`,
        type: "food_delivery",
        customerName: `Customer ${i}`,
        customerPhone: `+91-${9000000000 + i}`,
        customerAddress: `Address ${i}, Delhi`,
        status: "completed",
        startedAt: new Date(Date.now() - (i + 1) * 3600000),
        completedAt: new Date(Date.now() - i * 3600000),
        rating: 4 + Math.random(),
        feedback: i % 3 === 0 ? "Good delivery" : undefined,
        createdAt: new Date(Date.now() - (i + 2) * 3600000),
        updatedAt: new Date(Date.now() - i * 3600000),
      })
    }

    // Seed Verifications
    const verificationResults: Verification["result"][] = ["GREEN", "GREEN", "GREEN", "GREEN", "YELLOW", "RED"]
    for (let i = 1; i <= 50; i++) {
      const requestId = `VER-2024-${String(i).padStart(6, "0")}`
      const workers = [
        "NWIR-2024-001234",
        "NWIR-2024-005678",
        "NWIR-2024-009012",
        "NWIR-2024-003456",
        "NWIR-2024-007890",
      ]
      const selectedWorker = workers[Math.floor(Math.random() * workers.length)]
      const result = verificationResults[Math.floor(Math.random() * verificationResults.length)]

      this.verifications.set(requestId, {
        requestId,
        verifierId: i % 3 === 0 ? "usr_police_001" : i % 2 === 0 ? "usr_emp_001" : "security_gate_001",
        verifierName: i % 3 === 0 ? "Inspector Sharma" : i % 2 === 0 ? "Zomato HR" : "Security Gate",
        verifierRole: i % 3 === 0 ? "law_enforcement" : "employer",
        verifierOrganization: i % 3 === 0 ? "Delhi Police" : "Zomato",
        workerId: selectedWorker,
        workerName: this.workers.get(selectedWorker)?.fullName || "Unknown",
        method: i % 4 === 0 ? "biometric" : i % 3 === 0 ? "id_lookup" : "qr_scan",
        result,
        reason:
          result === "GREEN"
            ? "Identity verified, active contract, trust score within acceptable range"
            : result === "YELLOW"
              ? "Background check pending, monitoring recommended"
              : "Worker suspended, verification failed",
        riskFlags: result === "RED" ? ["Background check failed", "Multiple complaints"] : [],
        trustScoreAtTime: this.workers.get(selectedWorker)?.trustScore || 50,
        location: { lat: 28.6139 + Math.random() * 0.1, lng: 77.209 + Math.random() * 0.1 },
        locationName: "Delhi NCR",
        responseTimeMs: 100 + Math.floor(Math.random() * 400),
        timestamp: new Date(Date.now() - i * 3600000 - Math.random() * 3600000),
      })
    }

    // Seed Incidents
    this.incidents.set("INC-2024-001", {
      incidentId: "INC-2024-001",
      workerId: "NWIR-2024-005678",
      workerName: "Amit Singh",
      reporterId: "customer_001",
      reporterName: "Anonymous Customer",
      reporterType: "customer",
      type: "complaint",
      severity: "medium",
      title: "Delayed delivery and rude behavior",
      description:
        "Delivery was delayed by 45 minutes. When asked about the delay, the delivery person was rude and unprofessional. Order was also partially incorrect.",
      status: "investigating",
      assignedTo: "usr_emp_001",
      assignedToName: "Zomato HR Manager",
      createdAt: new Date("2024-12-10"),
      updatedAt: new Date("2024-12-11"),
    })

    this.incidents.set("INC-2024-002", {
      incidentId: "INC-2024-002",
      workerId: "NWIR-2024-005678",
      workerName: "Amit Singh",
      reporterId: "usr_emp_002",
      reporterName: "Swiggy Operations",
      reporterType: "employer",
      type: "fraud",
      severity: "high",
      title: "Suspected package tampering",
      description:
        "Multiple customer complaints about opened packages. GPS data shows unusual stops during delivery routes. Pattern suggests systematic tampering. Evidence attached.",
      evidenceUrls: ["/evidence/tamper_001.jpg", "/evidence/gps_log_001.pdf"],
      status: "open",
      createdAt: new Date("2024-12-09"),
      updatedAt: new Date("2024-12-09"),
    })

    this.incidents.set("INC-2024-003", {
      incidentId: "INC-2024-003",
      workerId: "NWIR-2024-007890",
      workerName: "Sunita Devi",
      reporterId: "usr_police_001",
      reporterName: "Inspector Sharma",
      reporterType: "law_enforcement",
      type: "criminal",
      severity: "critical",
      title: "Criminal record discovered",
      description:
        "During routine verification, criminal record was discovered. Previous conviction for theft (IPC 379). Immediate suspension recommended. FIR details attached.",
      location: { lat: 13.0827, lng: 80.2707 },
      locationName: "Chennai Central",
      status: "resolved",
      resolution:
        "Worker terminated immediately. Contract cancelled with all employers. Alert issued to all platforms. Case referred to local police station.",
      assignedTo: "usr_admin_001",
      assignedToName: "System Administrator",
      createdAt: new Date("2024-11-15"),
      updatedAt: new Date("2024-11-16"),
      resolvedAt: new Date("2024-11-16"),
    })

    this.incidents.set("INC-2024-004", {
      incidentId: "INC-2024-004",
      workerId: "NWIR-2024-001234",
      workerName: "Rajesh Kumar",
      reporterId: "customer_002",
      reporterName: "Anonymous Customer",
      reporterType: "customer",
      type: "safety",
      severity: "low",
      title: "Minor traffic violation during delivery",
      description:
        "Delivery person was observed jumping a red light while delivering order. No accident occurred but posed safety risk.",
      status: "dismissed",
      resolution:
        "Warning issued to worker. First offense, no further action required. Worker acknowledged and promised compliance.",
      createdAt: new Date("2024-12-01"),
      resolvedAt: new Date("2024-12-02"),
      updatedAt: new Date("2024-12-02"),
    })

    // Seed Audit Logs
    for (let i = 1; i <= 100; i++) {
      const logId = `LOG-2024-${String(i).padStart(6, "0")}`
      const actions = [
        "WORKER_STATUS_UPDATE",
        "VERIFICATION_REQUEST",
        "CONTRACT_CREATED",
        "INCIDENT_REPORTED",
        "INCIDENT_RESOLVED",
        "LOGIN",
        "LOGOUT",
        "WORKER_ENROLLED",
        "BACKGROUND_CHECK_UPDATED",
        "TRUST_SCORE_RECALCULATED",
      ]
      const resources = ["worker", "verification", "contract", "incident", "session", "user"]

      this.auditLogs.set(logId, {
        logId,
        actorId: i % 3 === 0 ? "usr_admin_001" : i % 2 === 0 ? "usr_emp_001" : "usr_police_001",
        actorName: i % 3 === 0 ? "System Administrator" : i % 2 === 0 ? "Zomato HR" : "Inspector Sharma",
        actorRole: i % 3 === 0 ? "admin" : i % 2 === 0 ? "employer" : "law_enforcement",
        action: actions[Math.floor(Math.random() * actions.length)],
        resource: resources[Math.floor(Math.random() * resources.length)],
        resourceId: `RES-${1000 + i}`,
        details: { note: `Audit log entry ${i}` },
        ipAddress: `192.168.1.${Math.floor(Math.random() * 255)}`,
        userAgent: "Mozilla/5.0 NWIR-Console/2.4.1",
        timestamp: new Date(Date.now() - i * 1800000),
      })
    }

    // Seed Alerts
    this.alerts.set("ALERT-001", {
      id: "ALERT-001",
      type: "critical",
      title: "High-Risk Worker Detected",
      message: "Worker NWIR-2024-007890 has been flagged with criminal background. Immediate action required.",
      resourceType: "worker",
      resourceId: "NWIR-2024-007890",
      timestamp: new Date(),
      isRead: false,
      actionUrl: "/admin/workers/NWIR-2024-007890",
    })

    this.alerts.set("ALERT-002", {
      id: "ALERT-002",
      type: "warning",
      title: "Background Check Pending",
      message: "15 workers have background checks pending for more than 7 days.",
      resourceType: "system",
      resourceId: "bg_check_queue",
      timestamp: new Date(Date.now() - 3600000),
      isRead: false,
      actionUrl: "/admin/background-checks",
    })

    this.alerts.set("ALERT-003", {
      id: "ALERT-003",
      type: "warning",
      title: "Contract Expiring Soon",
      message: "23 contracts are expiring within the next 30 days.",
      resourceType: "contract",
      resourceId: "expiring_contracts",
      timestamp: new Date(Date.now() - 7200000),
      isRead: true,
      actionUrl: "/admin/contracts?filter=expiring",
    })
  }
}

// Singleton database instance
let dbInstance: DatabaseStore | null = null

function getDB(): DatabaseStore {
  if (!dbInstance) {
    dbInstance = new DatabaseStore()
  }
  return dbInstance
}

// ==================== USER OPERATIONS ====================

export async function findUserByEmail(email: string): Promise<User | null> {
  const db = getDB()
  for (const user of db.users.values()) {
    if (user.email.toLowerCase() === email.toLowerCase()) {
      return user
    }
  }
  return null
}

export async function findUserById(id: string): Promise<User | null> {
  return getDB().users.get(id) || null
}

export async function createUser(userData: Omit<User, "id" | "createdAt" | "failedLoginAttempts">): Promise<User> {
  const db = getDB()
  const id = generateId("USR")
  const user: User = {
    ...userData,
    id,
    createdAt: new Date(),
    failedLoginAttempts: 0,
  }
  db.users.set(id, user)
  return user
}

export async function updateUser(id: string, updates: Partial<User>): Promise<User | null> {
  const db = getDB()
  const user = db.users.get(id)
  if (!user) return null
  const updated = { ...user, ...updates }
  db.users.set(id, updated)
  return updated
}

export async function verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(plainPassword, hashedPassword)
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

// ==================== WORKER OPERATIONS ====================

export async function getAllWorkers(filters?: {
  status?: string
  search?: string
  employerId?: string
  backgroundCheckStatus?: string
  limit?: number
  offset?: number
}): Promise<{ workers: Worker[]; total: number }> {
  const db = getDB()
  let workers = Array.from(db.workers.values())

  if (filters?.status && filters.status !== "all") {
    workers = workers.filter((w) => w.status === filters.status)
  }

  if (filters?.employerId) {
    workers = workers.filter((w) => w.employerIds.includes(filters.employerId!))
  }

  if (filters?.backgroundCheckStatus) {
    workers = workers.filter((w) => w.backgroundCheckStatus === filters.backgroundCheckStatus)
  }

  if (filters?.search) {
    const search = filters.search.toLowerCase()
    workers = workers.filter(
      (w) =>
        w.fullName.toLowerCase().includes(search) ||
        w.workerId.toLowerCase().includes(search) ||
        w.phone.includes(search) ||
        w.email.toLowerCase().includes(search),
    )
  }

  // Sort by creation date descending
  workers.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const total = workers.length

  if (filters?.offset !== undefined && filters?.limit !== undefined) {
    workers = workers.slice(filters.offset, filters.offset + filters.limit)
  } else if (filters?.limit) {
    workers = workers.slice(0, filters.limit)
  }

  return { workers, total }
}

export async function getWorkerById(workerId: string): Promise<Worker | null> {
  return getDB().workers.get(workerId) || null
}

export async function createWorker(workerData: Omit<Worker, "workerId" | "createdAt" | "updatedAt">): Promise<Worker> {
  const db = getDB()
  const workerId = generateWorkerId()
  const worker: Worker = {
    ...workerData,
    workerId,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  db.workers.set(workerId, worker)

  // Create audit log
  await createAuditLog({
    actorId: "system",
    actorRole: "admin",
    action: "WORKER_ENROLLED",
    resource: "worker",
    resourceId: workerId,
    details: { fullName: worker.fullName },
  })

  return worker
}

export async function updateWorker(workerId: string, updates: Partial<Worker>): Promise<Worker | null> {
  const db = getDB()
  const worker = db.workers.get(workerId)
  if (!worker) return null

  const previousState = { ...worker }
  const updated: Worker = { ...worker, ...updates, updatedAt: new Date() }
  db.workers.set(workerId, updated)

  // Create audit log for status changes
  if (updates.status && updates.status !== previousState.status) {
    await createAuditLog({
      actorId: "system",
      actorRole: "admin",
      action: "WORKER_STATUS_UPDATE",
      resource: "worker",
      resourceId: workerId,
      details: { previousStatus: previousState.status, newStatus: updates.status },
      previousState: { status: previousState.status },
      newState: { status: updates.status },
    })
  }

  return updated
}

export async function getWorkerWithRelations(workerId: string): Promise<{
  worker: Worker
  employers: Employer[]
  contracts: Contract[]
  devices: Device[]
  recentVerifications: Verification[]
  incidents: Incident[]
} | null> {
  const db = getDB()
  const worker = db.workers.get(workerId)
  if (!worker) return null

  const employers = worker.employerIds.map((id) => db.employers.get(id)).filter(Boolean) as Employer[]

  const contracts = Array.from(db.contracts.values())
    .filter((c) => c.workerId === workerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const devices = Array.from(db.devices.values()).filter((d) => d.workerId === workerId)

  const recentVerifications = Array.from(db.verifications.values())
    .filter((v) => v.workerId === workerId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 20)

  const incidents = Array.from(db.incidents.values())
    .filter((i) => i.workerId === workerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  return { worker, employers, contracts, devices, recentVerifications, incidents }
}

// ==================== EMPLOYER OPERATIONS ====================

export async function getAllEmployers(): Promise<Employer[]> {
  return Array.from(getDB().employers.values())
}

export async function getEmployerById(employerId: string): Promise<Employer | null> {
  return getDB().employers.get(employerId) || null
}

export async function getEmployerByUserId(userId: string): Promise<Employer | null> {
  const db = getDB()
  for (const employer of db.employers.values()) {
    if (employer.userId === userId) {
      return employer
    }
  }
  return null
}

export async function createEmployer(
  employerData: Omit<Employer, "employerId" | "createdAt" | "updatedAt">,
): Promise<Employer> {
  const db = getDB()
  const employerId = generateId("EMP")
  const employer: Employer = {
    ...employerData,
    employerId,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  db.employers.set(employerId, employer)
  return employer
}

// ==================== CONTRACT OPERATIONS ====================

export async function getAllContracts(filters?: {
  workerId?: string
  employerId?: string
  status?: string
}): Promise<Contract[]> {
  const db = getDB()
  let contracts = Array.from(db.contracts.values())

  if (filters?.workerId) {
    contracts = contracts.filter((c) => c.workerId === filters.workerId)
  }
  if (filters?.employerId) {
    contracts = contracts.filter((c) => c.employerId === filters.employerId)
  }
  if (filters?.status) {
    contracts = contracts.filter((c) => c.status === filters.status)
  }

  return contracts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function createContract(
  contractData: Omit<Contract, "contractId" | "createdAt" | "updatedAt" | "renewalCount">,
): Promise<Contract> {
  const db = getDB()
  const contractId = generateId("CON")
  const contract: Contract = {
    ...contractData,
    contractId,
    renewalCount: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  db.contracts.set(contractId, contract)

  // Update worker's employerIds
  const worker = db.workers.get(contractData.workerId)
  if (worker && !worker.employerIds.includes(contractData.employerId)) {
    worker.employerIds.push(contractData.employerId)
    db.workers.set(contractData.workerId, worker)
  }

  return contract
}

export async function updateContract(contractId: string, updates: Partial<Contract>): Promise<Contract | null> {
  const db = getDB()
  const contract = db.contracts.get(contractId)
  if (!contract) return null
  const updated = { ...contract, ...updates, updatedAt: new Date() }
  db.contracts.set(contractId, updated)
  return updated
}

// ==================== VERIFICATION OPERATIONS ====================

export async function getAllVerifications(filters?: {
  workerId?: string
  verifierId?: string
  result?: string
  limit?: number
  startDate?: Date
  endDate?: Date
}): Promise<Verification[]> {
  const db = getDB()
  let verifications = Array.from(db.verifications.values())

  if (filters?.workerId) {
    verifications = verifications.filter((v) => v.workerId === filters.workerId)
  }
  if (filters?.verifierId) {
    verifications = verifications.filter((v) => v.verifierId === filters.verifierId)
  }
  if (filters?.result) {
    verifications = verifications.filter((v) => v.result === filters.result)
  }
  if (filters?.startDate) {
    verifications = verifications.filter((v) => new Date(v.timestamp) >= filters.startDate!)
  }
  if (filters?.endDate) {
    verifications = verifications.filter((v) => new Date(v.timestamp) <= filters.endDate!)
  }

  verifications.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  if (filters?.limit) {
    verifications = verifications.slice(0, filters.limit)
  }

  return verifications
}

export async function createVerification(
  verificationData: Omit<Verification, "requestId" | "timestamp">,
): Promise<Verification> {
  const db = getDB()
  const requestId = generateId("VER")
  const verification: Verification = {
    ...verificationData,
    requestId,
    timestamp: new Date(),
  }
  db.verifications.set(requestId, verification)

  // Create audit log
  await createAuditLog({
    actorId: verificationData.verifierId,
    actorRole: verificationData.verifierRole,
    action: "VERIFICATION_REQUEST",
    resource: "verification",
    resourceId: requestId,
    details: {
      workerId: verificationData.workerId,
      result: verificationData.result,
      method: verificationData.method,
    },
  })

  return verification
}

// ==================== TASK OPERATIONS ====================

export async function getAllTasks(filters?: {
  workerId?: string
  employerId?: string
  status?: string
}): Promise<Task[]> {
  const db = getDB()
  let tasks = Array.from(db.tasks.values())

  if (filters?.workerId) {
    tasks = tasks.filter((t) => t.workerId === filters.workerId)
  }
  if (filters?.employerId) {
    tasks = tasks.filter((t) => t.employerId === filters.employerId)
  }
  if (filters?.status) {
    tasks = tasks.filter((t) => t.status === filters.status)
  }

  return tasks.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function createTask(taskData: Omit<Task, "taskId" | "createdAt" | "updatedAt">): Promise<Task> {
  const db = getDB()
  const taskId = generateId("TASK")
  const task: Task = {
    ...taskData,
    taskId,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  db.tasks.set(taskId, task)
  return task
}

export async function updateTask(taskId: string, updates: Partial<Task>): Promise<Task | null> {
  const db = getDB()
  const task = db.tasks.get(taskId)
  if (!task) return null
  const updated = { ...task, ...updates, updatedAt: new Date() }
  db.tasks.set(taskId, updated)
  return updated
}

// ==================== INCIDENT OPERATIONS ====================

export async function getAllIncidents(filters?: {
  workerId?: string
  status?: string
  severity?: string
  type?: string
}): Promise<Incident[]> {
  const db = getDB()
  let incidents = Array.from(db.incidents.values())

  if (filters?.workerId) {
    incidents = incidents.filter((i) => i.workerId === filters.workerId)
  }
  if (filters?.status) {
    incidents = incidents.filter((i) => i.status === filters.status)
  }
  if (filters?.severity) {
    incidents = incidents.filter((i) => i.severity === filters.severity)
  }
  if (filters?.type) {
    incidents = incidents.filter((i) => i.type === filters.type)
  }

  return incidents.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export async function getIncidentById(incidentId: string): Promise<Incident | null> {
  return getDB().incidents.get(incidentId) || null
}

export async function createIncident(
  incidentData: Omit<Incident, "incidentId" | "createdAt" | "updatedAt">,
): Promise<Incident> {
  const db = getDB()
  const incidentId = generateId("INC")
  const incident: Incident = {
    ...incidentData,
    incidentId,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  db.incidents.set(incidentId, incident)

  // Update worker's incident count
  const worker = db.workers.get(incidentData.workerId)
  if (worker) {
    worker.totalIncidents = (worker.totalIncidents || 0) + 1
    db.workers.set(incidentData.workerId, worker)
  }

  // Create alert for high/critical incidents
  if (incidentData.severity === "high" || incidentData.severity === "critical") {
    await createAlert({
      type: incidentData.severity === "critical" ? "critical" : "warning",
      title: `${incidentData.severity.toUpperCase()} Incident Reported`,
      message: `${incidentData.title} - Worker: ${incidentData.workerName}`,
      resourceType: "incident",
      resourceId: incidentId,
      actionUrl: `/admin/incidents/${incidentId}`,
    })
  }

  return incident
}

export async function updateIncident(incidentId: string, updates: Partial<Incident>): Promise<Incident | null> {
  const db = getDB()
  const incident = db.incidents.get(incidentId)
  if (!incident) return null
  const updated = { ...incident, ...updates, updatedAt: new Date() }
  db.incidents.set(incidentId, updated)
  return updated
}

// ==================== AUDIT LOG OPERATIONS ====================

export async function getAllAuditLogs(filters?: {
  actorId?: string
  action?: string
  resource?: string
  limit?: number
  startDate?: Date
  endDate?: Date
}): Promise<AuditLog[]> {
  const db = getDB()
  let logs = Array.from(db.auditLogs.values())

  if (filters?.actorId) {
    logs = logs.filter((l) => l.actorId === filters.actorId)
  }
  if (filters?.action) {
    logs = logs.filter((l) => l.action === filters.action)
  }
  if (filters?.resource) {
    logs = logs.filter((l) => l.resource === filters.resource)
  }
  if (filters?.startDate) {
    logs = logs.filter((l) => new Date(l.timestamp) >= filters.startDate!)
  }
  if (filters?.endDate) {
    logs = logs.filter((l) => new Date(l.timestamp) <= filters.endDate!)
  }

  logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  if (filters?.limit) {
    logs = logs.slice(0, filters.limit)
  }

  return logs
}

export async function createAuditLog(logData: Omit<AuditLog, "logId" | "timestamp">): Promise<AuditLog> {
  const db = getDB()
  const logId = generateId("LOG")
  const log: AuditLog = {
    ...logData,
    logId,
    timestamp: new Date(),
  }
  db.auditLogs.set(logId, log)
  return log
}

// ==================== ALERT OPERATIONS ====================

export async function getAllAlerts(unreadOnly = false): Promise<Alert[]> {
  const db = getDB()
  let alerts = Array.from(db.alerts.values())
  if (unreadOnly) {
    alerts = alerts.filter((a) => !a.isRead)
  }
  return alerts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export async function createAlert(alertData: Omit<Alert, "id" | "timestamp" | "isRead">): Promise<Alert> {
  const db = getDB()
  const id = generateId("ALERT")
  const alert: Alert = {
    ...alertData,
    id,
    timestamp: new Date(),
    isRead: false,
  }
  db.alerts.set(id, alert)
  return alert
}

export async function markAlertAsRead(alertId: string): Promise<void> {
  const db = getDB()
  const alert = db.alerts.get(alertId)
  if (alert) {
    alert.isRead = true
    db.alerts.set(alertId, alert)
  }
}

// ==================== DEVICE OPERATIONS ====================

export async function getDevicesByWorkerId(workerId: string): Promise<Device[]> {
  const db = getDB()
  return Array.from(db.devices.values()).filter((d) => d.workerId === workerId)
}

export async function updateDeviceLocation(deviceId: string, location: GeoLocation): Promise<void> {
  const db = getDB()
  const device = db.devices.get(deviceId)
  if (device) {
    device.lastSeenGeo = location
    device.lastSeen = new Date()
    db.devices.set(deviceId, device)
  }
}

// ==================== DASHBOARD STATS ====================

export async function getDashboardStats(): Promise<DashboardStats> {
  const db = getDB()
  const workers = Array.from(db.workers.values())
  const employers = Array.from(db.employers.values())
  const verifications = Array.from(db.verifications.values())
  const incidents = Array.from(db.incidents.values())
  const contracts = Array.from(db.contracts.values())
  const tasks = Array.from(db.tasks.values())

  const now = new Date()
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000)
  const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
  const lastMonth = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  const verifications24h = verifications.filter((v) => new Date(v.timestamp) >= yesterday)
  const verifications7d = verifications.filter((v) => new Date(v.timestamp) >= lastWeek)
  const verifications30d = verifications.filter((v) => new Date(v.timestamp) >= lastMonth)

  const greenCount = verifications24h.filter((v) => v.result === "GREEN").length
  const yellowCount = verifications24h.filter((v) => v.result === "YELLOW").length
  const redCount = verifications24h.filter((v) => v.result === "RED").length
  const total24h = verifications24h.length || 1

  const avgResponseTime =
    verifications24h.length > 0
      ? verifications24h.reduce((sum, v) => sum + v.responseTimeMs, 0) / verifications24h.length
      : 0

  const activeWorkers = workers.filter((w) => w.status === "active").length
  const suspendedWorkers = workers.filter((w) => w.status === "suspended").length
  const newWorkersToday = workers.filter((w) => new Date(w.createdAt) >= today).length

  const openIncidents = incidents.filter((i) => i.status === "open" || i.status === "investigating").length
  const criticalIncidents = incidents.filter((i) => i.severity === "critical" && i.status !== "resolved").length

  const pendingBackgroundChecks = workers.filter((w) => w.backgroundCheckStatus === "pending").length
  const pendingPoliceVerifications = workers.filter((w) => w.policeVerificationStatus === "pending").length

  const activeContracts = contracts.filter((c) => c.status === "active").length
  const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
  const expiringContracts = contracts.filter(
    (c) => c.status === "active" && c.endDate && new Date(c.endDate) <= thirtyDaysFromNow,
  ).length

  const activeTasks = tasks.filter((t) => t.status === "in_progress" || t.status === "assigned").length
  const completedTasksToday = tasks.filter(
    (t) => t.status === "completed" && t.completedAt && new Date(t.completedAt) >= today,
  ).length

  return {
    totalWorkers: workers.length,
    activeWorkers,
    suspendedWorkers,
    newWorkersToday,
    totalEmployers: employers.length,
    activeEmployers: employers.filter((e) => e.isVerified).length,
    totalVerifications24h: verifications24h.length,
    totalVerifications7d: verifications7d.length,
    totalVerifications30d: verifications30d.length,
    greenVerifications: greenCount,
    yellowVerifications: yellowCount,
    redVerifications: redCount,
    greenPercentage: Math.round((greenCount / total24h) * 100),
    yellowPercentage: Math.round((yellowCount / total24h) * 100),
    redPercentage: Math.round((redCount / total24h) * 100),
    avgResponseTimeMs: Math.round(avgResponseTime),
    openIncidents,
    criticalIncidents,
    pendingBackgroundChecks,
    pendingPoliceVerifications,
    activeContracts,
    expiringContracts,
    activeTasks,
    completedTasksToday,
    systemHealth: criticalIncidents > 0 ? "degraded" : "healthy",
    lastUpdated: new Date(),
  }
}

// ==================== VERIFICATION ACTIVITY DATA ====================

export async function getVerificationActivityData(
  hours = 24,
): Promise<{ time: string; verifications: number; green: number; yellow: number; red: number }[]> {
  const db = getDB()
  const verifications = Array.from(db.verifications.values())
  const now = new Date()
  const data: { time: string; verifications: number; green: number; yellow: number; red: number }[] = []

  for (let i = hours - 1; i >= 0; i--) {
    const hourStart = new Date(now.getTime() - (i + 1) * 60 * 60 * 1000)
    const hourEnd = new Date(now.getTime() - i * 60 * 60 * 1000)

    const hourVerifications = verifications.filter((v) => {
      const timestamp = new Date(v.timestamp)
      return timestamp >= hourStart && timestamp < hourEnd
    })

    data.push({
      time: hourStart.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      verifications: hourVerifications.length,
      green: hourVerifications.filter((v) => v.result === "GREEN").length,
      yellow: hourVerifications.filter((v) => v.result === "YELLOW").length,
      red: hourVerifications.filter((v) => v.result === "RED").length,
    })
  }

  return data
}

// ==================== RISK DISTRIBUTION DATA ====================

export async function getRiskDistributionData(): Promise<
  { name: string; value: number; color: string; percentage: number }[]
> {
  const db = getDB()
  const workers = Array.from(db.workers.values())

  const lowRisk = workers.filter((w) => w.trustScore >= 70).length
  const mediumRisk = workers.filter((w) => w.trustScore >= 40 && w.trustScore < 70).length
  const highRisk = workers.filter((w) => w.trustScore < 40).length
  const total = workers.length || 1

  return [
    { name: "Low Risk (70-100)", value: lowRisk, color: "#10b981", percentage: Math.round((lowRisk / total) * 100) },
    {
      name: "Medium Risk (40-69)",
      value: mediumRisk,
      color: "#f59e0b",
      percentage: Math.round((mediumRisk / total) * 100),
    },
    { name: "High Risk (0-39)", value: highRisk, color: "#ef4444", percentage: Math.round((highRisk / total) * 100) },
  ]
}

// Export database for direct access in API routes
export { getDB }

// Backwards-compatible `database` object used by older API routes
export const database: {
  getTasks: (filters?: { workerId?: string; employerId?: string; status?: string }) => Promise<Task[]>
  getTasksByWorkerId: (workerId: string) => Promise<Task[]>
  getTasksByEmployerId: (employerId: string) => Promise<Task[]>
  createTask: (taskData: Omit<Task, "taskId" | "createdAt" | "updatedAt">) => Promise<Task>

  getContracts: (filters?: { workerId?: string; employerId?: string; status?: string }) => Promise<Contract[]>
  getContractsByWorkerId: (workerId: string) => Promise<Contract[]>
  getContractsByEmployerId: (employerId: string) => Promise<Contract[]>
  createContract: (
    contractData: Omit<Contract, "contractId" | "createdAt" | "updatedAt" | "renewalCount">,
  ) => Promise<Contract>

  getVerifications: (filters?: any) => Promise<Verification[]>
  getVerificationsByWorkerId: (workerId: string) => Promise<Verification[]>

  getIncidents: (filters?: any) => Promise<Incident[]>
  updateIncident: (incidentId: string, updates: Partial<Incident>) => Promise<Incident | null>

  getWorkerById: (workerId: string) => Promise<Worker | null>
  updateWorker: (workerId: string, updates: Partial<Worker>) => Promise<Worker | null>

  getEmployers: () => Promise<Employer[]>
  createEmployer: (employerData: Omit<Employer, "employerId" | "createdAt" | "updatedAt">) => Promise<Employer>

  getAuditLogs: (filters?: any) => Promise<AuditLog[]>
  createAuditLog: (logData: Omit<AuditLog, "logId" | "timestamp">) => Promise<AuditLog>
} = {
  // TASKS
  getTasks: (filters) => getAllTasks(filters as any),
  getTasksByWorkerId: (workerId) => getAllTasks({ workerId }),
  getTasksByEmployerId: (employerId) => getAllTasks({ employerId }),
  createTask,

  // CONTRACTS
  getContracts: (filters) => getAllContracts(filters as any),
  getContractsByWorkerId: (workerId) => getAllContracts({ workerId }),
  getContractsByEmployerId: (employerId) => getAllContracts({ employerId }),
  createContract,

  // VERIFICATIONS
  getVerifications: (filters) => getAllVerifications(filters as any),
  getVerificationsByWorkerId: (workerId) => getAllVerifications({ workerId }),

  // INCIDENTS
  getIncidents: (filters) => getAllIncidents(filters as any),
  updateIncident,

  // WORKERS
  getWorkerById,
  updateWorker,

  // EMPLOYERS
  getEmployers: getAllEmployers,
  createEmployer,

  // AUDIT LOGS
  getAuditLogs: (filters) => getAllAuditLogs(filters as any),
  createAuditLog,
}
