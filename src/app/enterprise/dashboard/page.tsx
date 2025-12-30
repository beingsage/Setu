"use client"

import { useDashboardSummary, useDashboardTrends } from "@/hooks/use-dashboard"
import { useAnalyticsSummary, useAnalyticsTrends } from "@/hooks/use-analytics"

export default function EnterpriseDashboard() {
  const { data: summary, isLoading: loadingSummary } = useDashboardSummary()
  const { data: trends } = useDashboardTrends("7d")
  const { data: aSummary } = useAnalyticsSummary()
  const { data: aTrends } = useAnalyticsTrends(7 * 24)

  if (loadingSummary) return <div className="container py-16">Loading dashboard...</div>

  return (
    <main className="container py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold">Enterprise Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-slate-800 p-4 rounded">Total events: {aSummary?.total_events ?? summary?.total_complaints}</div>
          <div className="bg-slate-800 p-4 rounded">Escalated: {summary?.escalated_pct ?? "-"}%</div>
          <div className="bg-slate-800 p-4 rounded">Auto resolved: {summary?.auto_resolved_pct ?? "-"}%</div>
        </div>

        <section className="mt-6">
          <h2 className="font-bold mb-2">Trends (7d)</h2>
          <div className="bg-slate-800 p-4 rounded">
            {(aTrends?.series || trends?.series || []).map((s: any) => (
              <div key={s.hour || s.date} className="flex justify-between">
                <div>{s.hour ? s.hour.slice(0, 13) : s.date}</div>
                <div>{s.count}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
