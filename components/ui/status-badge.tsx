import React from "react"

export function StatusBadge({ status = "unknown", size = "md" }: any) {
  const colors: any = {
    active: "bg-emerald-600",
    suspended: "bg-yellow-600",
    pending: "bg-amber-600",
    clear: "bg-emerald-600",
    pending: "bg-yellow-500",
    unknown: "bg-slate-600",
    destructive: "bg-red-600",
  }
  const cls = colors[status] || colors.unknown
  return <span className={`${cls} text-xs px-2 py-1 rounded`}>{String(status).toUpperCase()}</span>
}
