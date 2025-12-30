"use client"

import useSWR from "swr"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function useEvents() {
  const { data, error } = useSWR(`${API_BASE}/api/enterprise/events`, fetcher, { refreshInterval: 5000 })
  return { data, isLoading: !error && !data, error }
}
