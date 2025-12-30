"use client"

import useSWR from "swr"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function useAnalyticsSummary() {
  const { data, error } = useSWR(`${API_BASE}/api/enterprise/analytics/summary`, fetcher)
  return { data, isLoading: !error && !data, error }
}

export function useAnalyticsTrends(hours = 24) {
  const { data, error } = useSWR(`${API_BASE}/api/enterprise/analytics/trends?hours=${hours}`, fetcher)
  return { data, isLoading: !error && !data, error }
}

export function useAnalyticsHeatmap() {
  const { data, error } = useSWR(`${API_BASE}/api/enterprise/analytics/heatmap`, fetcher)
  return { data, isLoading: !error && !data, error }
}
