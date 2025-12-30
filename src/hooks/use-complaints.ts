"use client"

import useSWR from "swr"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function useComplaints({ page = 1, limit = 10, severity, category, stage, agentRole, search } = {}) {
  const qs = new URLSearchParams({ page: String(page), limit: String(limit) })
  if (severity) qs.set("severity", severity)
  if (category) qs.set("category", category)
  if (stage) qs.set("stage", stage)
  if (agentRole) qs.set("agentRole", agentRole)
  if (search) qs.set("search", search)
  const { data, error } = useSWR(`${API_BASE}/api/enterprise/complaints?${qs.toString()}`, fetcher)
  return { data, isLoading: !error && !data, error }
}

export async function getComplaintById(id: string) {
  try {
    const res = await fetch(`${API_BASE}/api/enterprise/complaints/${id}`)
    if (!res.ok) throw new Error("Not found")
    return res.json()
  } catch (err) {
    // Return a mocked complaint for demo purposes
    return {
      complaintId: id,
      category: 'Service',
      severity: 'medium',
      agentIdMasked: 'AG-***-1234',
      agentRole: 'Delivery Partner',
      verificationStatus: 'GREEN',
      stage: 'new',
      details: 'Mocked complaint for local demo',
    }
  }
}

export async function postComplaintAction(id: string, body: any) {
  try {
    const res = await fetch(`${API_BASE}/api/enterprise/complaints/${id}/actions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    return res.json()
  } catch (err) {
    // Backend may not be running during local demos; mock a success response
    return { success: true, timelineEntry: { action: body.action, actor: body.actor, time: new Date().toISOString(), payload: body } }
  }
}
