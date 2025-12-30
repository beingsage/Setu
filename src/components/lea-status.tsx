"use client"

import useSWR from "swr"

export default function LEAStatus({ id }: { id: string }) {
  const { data } = useSWR(`/api/enterprise/complaints/${id}/lea-status`, (u) => fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}${u}`).then(r=>r.json()))
  if (!data) return <div className="text-sm text-muted-foreground">Loading LEA status...</div>
  const lea = data.lea
  return (
    <div>
      <div><strong>Reference:</strong> {lea.lea_reference_id}</div>
      <div><strong>Jurisdiction:</strong> {lea.jurisdiction}</div>
      <div><strong>Status:</strong> {lea.status}</div>
      <div className="text-xs text-muted-foreground">Escalated at: {new Date(lea.escalated_at).toLocaleString()}</div>
    </div>
  )
}
