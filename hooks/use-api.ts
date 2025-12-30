"use client"

import { useEffect, useState } from "react"

function wait(ms = 500) {
  return new Promise((r) => setTimeout(r, ms))
}

export function useWorkers({ employerId }: { employerId: string }) {
  const [data, setData] = useState<any[] | null>(null)
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      await wait(300)
      const sample = [
        { workerId: "W-001", fullName: "Raj Kumar", trustScore: 85, status: "active", backgroundCheckStatus: "clear" },
        { workerId: "W-002", fullName: "Soniya Patel", trustScore: 72, status: "active", backgroundCheckStatus: "clear" },
        { workerId: "W-003", fullName: "Aman Verma", trustScore: 45, status: "suspended", backgroundCheckStatus: "pending" },
      ]
      if (mounted) {
        setData(sample)
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [employerId])

  return { data, isLoading }
}

export function useContracts({ employerId }: { employerId: string }) {
  const [data, setData] = useState<any[] | null>(null)
  const [isLoading, setLoading] = useState(true)
  useEffect(() => {
    let mounted = true
    ;(async () => {
      await wait(250)
      const sample = [
        { contractId: "C-001", status: "active", endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 20).toISOString() },
        { contractId: "C-002", status: "active", endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 90).toISOString() },
      ]
      if (mounted) {
        setData(sample)
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [employerId])
  return { data, isLoading }
}

export function useTasks({ employerId }: { employerId: string }) {
  const [data, setData] = useState<any[] | null>(null)
  const [isLoading, setLoading] = useState(true)
  useEffect(() => {
    let mounted = true
    ;(async () => {
      await wait(200)
      const sample = [
        { taskId: "T-001", status: "completed" },
        { taskId: "T-002", status: "pending" },
      ]
      if (mounted) {
        setData(sample)
        setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [employerId])
  return { data, isLoading }
}

export async function apiPost(path: string, body: any) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(`API POST ${path} failed: ${res.status} ${text}`)
  }

  return res.json()
}
