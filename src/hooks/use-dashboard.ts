"use client"

import useSWR from "swr"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function useDashboardSummary() {
  const { data, error } = useSWR(`${API_BASE}/api/enterprise/dashboard/summary`, fetcher)
  return { data, isLoading: !error && !data, error }
}

export function useDashboardTrends(range = "7d") {
  const { data, error } = useSWR(`${API_BASE}/api/enterprise/dashboard/trends?range=${range}`, fetcher)
  return { data, isLoading: !error && !data, error }
}
