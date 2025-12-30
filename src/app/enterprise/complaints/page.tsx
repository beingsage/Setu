"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { useComplaints } from "@/hooks/use-complaints"
import useSWR from "swr"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export default function EnterpriseComplaintsPage() {
  const [page] = useState(1)
  const [filters, setFilters] = useState<any>({})
  const { data: filterOpts } = useSWR(`/api/enterprise/complaints/filters`, (u) => fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}${u}`).then(r => r.json()))
  const { data, isLoading } = useComplaints({ page, ...filters })

  if (isLoading) return <div className="container py-16">Loading complaints...</div>

  const items = data?.items || []

  return (
    <main className="container py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Complaints</h1>
          <div className="flex gap-2 items-center">
            <select className="bg-muted border-border rounded p-2" value={filters.severity || ""} onChange={(e) => setFilters((f:any)=>({ ...f, severity: e.target.value || undefined }))}>
              <option value="">All Severities</option>
              {filterOpts?.severities?.map((s: any) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="bg-muted border-border rounded p-2" value={filters.stage || ""} onChange={(e) => setFilters((f:any)=>({ ...f, stage: e.target.value || undefined }))}>
              <option value="">All Stages</option>
              {filterOpts?.stages?.map((s: any) => <option key={s} value={s}>{s}</option>)}
            </select>
            <input placeholder="Search" className="bg-muted border-border rounded p-2" onChange={(e)=>setFilters((f:any)=>({ ...f, search: e.target.value }))} />
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Complaint</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead>Stage</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((c: any) => (
              <TableRow key={c.complaintId}>
                <TableCell>{c.complaintId}</TableCell>
                <TableCell>{c.severity}</TableCell>
                <TableCell>{c.agentIdMasked}</TableCell>
                <TableCell>{c.stage}</TableCell>
                <TableCell>
                  <Link href={`/enterprise/complaints/${c.complaintId}`}>
                    <Button size="sm">Open</Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  )
}
