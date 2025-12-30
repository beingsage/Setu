"use client"

import { useEvents } from "@/hooks/use-events"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function EnterpriseEventsPage() {
  const { data, isLoading } = useEvents()

  if (isLoading) return <div className="container py-16">Loading events...</div>

  const items = data?.events || []

  return (
    <main className="container py-16">
      <h1 className="text-2xl font-bold mb-4">Event Stream</h1>
      <div className="mb-4">
        <a
          className="inline-block mr-2 bg-primary/10 px-3 py-1 rounded text-sm"
          href="/api/enterprise/events/export?format=json"
        >
          Export JSON
        </a>
        <a className="inline-block bg-primary/10 px-3 py-1 rounded text-sm" href="/api/enterprise/events/export?format=csv">
          Export CSV
        </a>
      </div>
      <div className="overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Payload</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((e: any) => (
              <TableRow key={e.id}>
                <TableCell>{new Date(e.timestamp).toLocaleString()}</TableCell>
                <TableCell>
                  {e.type} {e._id ? <span className="ml-2 text-xs text-green-400 font-mono">(persisted)</span> : <span className="ml-2 text-xs text-yellow-300 font-mono">(in-memory)</span>}
                </TableCell>
                <TableCell className="max-w-md whitespace-pre-wrap wrap-break-word">{JSON.stringify(e.payload)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  )
}
