export async function evaluatePolicy(action: string, complaint: any, user: any) {
  // If external policy engine is configured, proxy the request
  const POLICY_URL = process.env.POLICY_URL
  const inputs = { action, complaint, user }
  if (POLICY_URL) {
    try {
      const r = await (globalThis.fetch as any)(POLICY_URL, { method: "POST", body: JSON.stringify(inputs), headers: { "Content-Type": "application/json" } })
      if (r.ok) {
        const json = await r.json()
        return { allow: !!json.allow, reason: json.reason || "external" }
      }
    } catch (err) {
      console.warn("policy proxy failed", err)
    }
  }

  // Local rule-based fallback
  const severity = (complaint && complaint.severity) || "LOW"
  const role = (user && user.role) || "guest"

  if (action === "ESCALATE") {
    if (severity === "HIGH") return { allow: true, reason: "severity-high" }
    if (role === "admin") return { allow: true, reason: "admin-override" }
    return { allow: false, reason: "not-high-severity" }
  }

  if (action === "TEMP_RESTRICT") {
    if (role === "admin" || role === "ops") return { allow: true }
    return { allow: false, reason: "insufficient-role" }
  }

  if (action === "CLEAR") {
    return { allow: role === "admin", reason: role === "admin" ? "admin" : "not-admin" }
  }

  // default allow
  return { allow: true }
}
