// Authentication utilities for NWIR system
// Complete authentication with bcrypt, sessions, and JWT-like tokens

import type { UserRole, Session } from "./types"
import {
  findUserByEmail,
  findUserById,
  createUser,
  updateUser,
  hashPassword,
  verifyPassword,
  createAuditLog,
} from "./database"
import { cookies } from "next/headers"

// In-memory session store (use Redis in production)
const sessions: Map<string, Session> = new Map()

// Generate unique IDs
export function generateId(prefix: string): string {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 8)
  return `${prefix}-${timestamp}-${random}`.toUpperCase()
}

// Generate Worker ID in NWIR format
export function generateWorkerId(): string {
  const year = new Date().getFullYear()
  const sequence = Math.floor(Math.random() * 900000) + 100000
  return `NWIR-${year}-${sequence}`
}

// Create session token
function generateToken(): string {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  return Array.from(array, (byte) => byte.toString(16).padStart(2, "0")).join("")
}

// Create session
export async function createSession(
  userId: string,
  role: UserRole,
  ipAddress?: string,
  userAgent?: string,
): Promise<string> {
  const sessionId = generateId("SES")
  const token = generateToken()
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

  const session: Session = {
    sessionId,
    userId,
    userRole: role,
    token,
    refreshToken: generateToken(),
    ipAddress: ipAddress || "unknown",
    userAgent: userAgent || "unknown",
    createdAt: new Date(),
    expiresAt,
    lastActivity: new Date(),
    isValid: true,
  }

  sessions.set(sessionId, session)
  return sessionId
}

// Validate session
export async function validateSession(
  sessionId: string,
): Promise<{ userId: string; role: UserRole; name?: string } | null> {
  const session = sessions.get(sessionId)
  if (!session || !session.isValid) return null
  if (new Date() > session.expiresAt) {
    sessions.delete(sessionId)
    return null
  }

  // Update last activity
  session.lastActivity = new Date()
  sessions.set(sessionId, session)

  // Get user info
  const user = await findUserById(session.userId)
  if (!user || !user.isActive) return null

  return { userId: session.userId, role: session.userRole, name: user.name }
}

// Get current session from cookies
export async function getCurrentSession(): Promise<{ userId: string; role: UserRole; name?: string } | null> {
  try {
    const cookieStore = await cookies()
    const sessionId = cookieStore.get("nwir_session")?.value
    if (!sessionId) return null
    return validateSession(sessionId)
  } catch {
    return null
  }
}

// Destroy session
export async function destroySession(sessionId: string): Promise<void> {
  const session = sessions.get(sessionId)
  if (session) {
    session.isValid = false
    sessions.delete(sessionId)
  }
}

// Login function
export async function login(
  email: string,
  password: string,
  ipAddress?: string,
  userAgent?: string,
): Promise<{
  success: boolean
  sessionId?: string
  user?: { id: string; email: string; role: UserRole; name: string }
  error?: string
}> {
  const user = await findUserByEmail(email)

  if (!user) {
    return { success: false, error: "Invalid email or password" }
  }

  if (!user.isActive) {
    return { success: false, error: "Account is deactivated. Contact administrator." }
  }

  // Check if account is locked
  if (user.lockedUntil && new Date() < new Date(user.lockedUntil)) {
    const remainingMinutes = Math.ceil((new Date(user.lockedUntil).getTime() - Date.now()) / 60000)
    return { success: false, error: `Account locked. Try again in ${remainingMinutes} minutes.` }
  }

  const passwordValid = await verifyPassword(password, user.passwordHash)

  if (!passwordValid) {
    // Increment failed attempts
    const failedAttempts = (user.failedLoginAttempts || 0) + 1
    const updates: any = { failedLoginAttempts: failedAttempts }

    // Lock account after 5 failed attempts
    if (failedAttempts >= 5) {
      updates.lockedUntil = new Date(Date.now() + 30 * 60 * 1000) // 30 minutes
    }

    await updateUser(user.id, updates)
    return { success: false, error: "Invalid email or password" }
  }

  // Reset failed attempts and update last login
  await updateUser(user.id, {
    failedLoginAttempts: 0,
    lockedUntil: undefined,
    lastLogin: new Date(),
    lastLoginIP: ipAddress,
  })

  const sessionId = await createSession(user.id, user.role, ipAddress, userAgent)

  // Create audit log
  await createAuditLog({
    actorId: user.id,
    actorName: user.name,
    actorRole: user.role,
    action: "LOGIN",
    resource: "session",
    resourceId: sessionId,
    details: { email: user.email, method: "password" },
    ipAddress,
    userAgent,
  })

  return {
    success: true,
    sessionId,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    },
  }
}

// Logout function
export async function logout(sessionId: string): Promise<void> {
  const session = sessions.get(sessionId)
  if (session) {
    await createAuditLog({
      actorId: session.userId,
      actorRole: session.userRole,
      action: "LOGOUT",
      resource: "session",
      resourceId: sessionId,
    })
  }
  await destroySession(sessionId)
}

// Register function
export async function register(userData: {
  email: string
  password: string
  name: string
  role: UserRole
  phone?: string
}): Promise<{ success: boolean; userId?: string; error?: string }> {
  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(userData.email)) {
    return { success: false, error: "Invalid email format" }
  }

  // Validate password strength
  if (userData.password.length < 8) {
    return { success: false, error: "Password must be at least 8 characters" }
  }

  // Check if email already exists
  const existing = await findUserByEmail(userData.email)
  if (existing) {
    return { success: false, error: "Email already registered" }
  }

  // Validate role
  const validRoles: UserRole[] = ["admin", "employer", "law_enforcement", "worker"]
  if (!validRoles.includes(userData.role)) {
    return { success: false, error: "Invalid role specified" }
  }

  const passwordHash = await hashPassword(userData.password)

  const newUser = await createUser({
    email: userData.email.toLowerCase(),
    passwordHash,
    role: userData.role,
    name: userData.name,
    phone: userData.phone,
    isActive: true,
    emailVerified: false,
    twoFactorEnabled: false,
  })

  // Create audit log
  await createAuditLog({
    actorId: newUser.id,
    actorName: newUser.name,
    actorRole: newUser.role,
    action: "USER_REGISTERED",
    resource: "user",
    resourceId: newUser.id,
    details: { email: newUser.email, role: newUser.role },
  })

  return { success: true, userId: newUser.id }
}

// Role-based access check
export function hasAccess(userRole: UserRole, requiredRoles: UserRole[]): boolean {
  return requiredRoles.includes(userRole)
}

// Permission matrix
export const PERMISSIONS = {
  admin: [
    "view_all_workers",
    "edit_worker_status",
    "enroll_worker",
    "view_all_employers",
    "manage_employers",
    "view_all_verifications",
    "view_all_incidents",
    "resolve_incidents",
    "view_audit_logs",
    "manage_system",
    "view_analytics",
    "export_data",
    "manage_users",
  ],
  employer: [
    "view_own_workers",
    "create_contracts",
    "terminate_contracts",
    "view_own_contracts",
    "create_tasks",
    "view_own_tasks",
    "report_incidents",
    "verify_workers",
    "view_own_analytics",
  ],
  law_enforcement: [
    "verify_any_worker",
    "view_worker_details",
    "view_worker_history",
    "view_incidents",
    "report_incidents",
    "emergency_verification",
    "view_criminal_records",
    "request_background_check",
    "generate_reports",
  ],
  worker: [
    "view_own_profile",
    "update_own_profile",
    "view_own_tasks",
    "complete_tasks",
    "view_own_verifications",
    "update_location",
    "update_device",
    "view_own_contracts",
  ],
} as const

export function hasPermission(userRole: UserRole, permission: string): boolean {
  const rolePermissions = PERMISSIONS[userRole] as readonly string[]
  return rolePermissions.includes(permission)
}

// Get role display name
export function getRoleDisplayName(role: UserRole): string {
  const names: Record<UserRole, string> = {
    admin: "System Administrator",
    employer: "Employer",
    law_enforcement: "Law Enforcement",
    worker: "Gig Worker",
  }
  return names[role] || role
}

// Get role redirect path after login
export function getRoleRedirectPath(role: UserRole): string {
  const paths: Record<UserRole, string> = {
    admin: "/admin",
    employer: "/employer",
    law_enforcement: "/law-enforcement",
    worker: "/worker",
  }
  return paths[role] || "/"
}
