"use client"

import { use, useEffect, useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { getComplaintById, postComplaintAction } from "@/hooks/use-complaints"
import useSWR, { mutate } from "swr"
import { Button } from "@/components/ui/button"

export default function ComplaintDetail({ params }: { params: { id: string } }) {
  const complaint = use(getComplaintById(params.id))
  const { data: timelineData } = useSWR(`/api/enterprise/complaints/${params.id}/timeline`, (u) => fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'}${u}`).then(r => r.json()))
  const timeline = timelineData?.timeline || []
  const { toast } = useToast()

  const doAction = async (action: string) => {
    await postComplaintAction(params.id, { action, actor: "enterprise_user_1" })
    // refresh timeline and complaint details
    mutate(`/api/enterprise/complaints/${params.id}/timeline`)
    toast({ title: 'Action performed', description: `${action} executed` })
    // small delay for user to see toast before refresh
    setTimeout(() => window.location.reload(), 700)
  }


  return (
    <main className="container py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold">{complaint.complaintId}</h1>
        <p className="text-sm text-muted-foreground">{complaint.category} — {complaint.severity}</p>

        <section className="mt-6 bg-slate-800 p-4 rounded">
          <p><strong>Agent:</strong> {complaint.agentIdMasked} ({complaint.agentRole})</p>
          <p><strong>Verification:</strong> {complaint.verificationStatus}</p>
          <p><strong>Stage:</strong> {complaint.stage}</p>
          <div className="mt-4 flex gap-2">
            <Button onClick={() => doAction("ACKNOWLEDGE")}>Acknowledge</Button>
            <Button onClick={() => doAction("TEMP_RESTRICT")}>Temp Restrict</Button>
            <Button onClick={() => doAction("ESCALATE")}>Escalate</Button>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-bold">Timeline</h2>
          <div className="mt-2 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Updated: {timeline.length ? new Date(timeline[timeline.length - 1].time).toLocaleString() : "-"}</div>
            <div>
              <button className="inline-block bg-primary/10 px-3 py-1 rounded text-sm" onClick={() => mutate(`/api/enterprise/complaints/${params.id}/timeline`)}>
                Refresh
              </button>
            </div>
          </div>
          <div className="bg-slate-800 p-4 rounded mt-2">
            {timeline.length === 0 && <div className="text-sm text-muted-foreground">No timeline entries</div>}
            {timeline.map((t: any, idx: number) => (
              <div key={idx} className="py-2 border-b border-border">
                <div className="flex justify-between">
                  <div className="font-mono text-xs">{new Date(t.time).toLocaleString()}</div>
                  <div className="text-sm">{t.action}</div>
                </div>
                <div className="text-sm text-muted-foreground">{t.actor} — {JSON.stringify(t.payload)}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="mt-6">
          <h2 className="text-lg font-bold">Audit</h2>
          <div className="flex gap-2 mt-2">
            <a className="btn" href={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/enterprise/complaints/${params.id}/audit/export?format=json`} target="_blank" rel="noreferrer">
              Download JSON
            </a>
            <a className="btn" href={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/enterprise/complaints/${params.id}/audit/export?format=pdf`} target="_blank" rel="noreferrer">
              Download PDF
            </a>
          </div>
        </section>
        <section className="mt-6">
          <h2 className="text-lg font-bold">LEA Status</h2>
          <div className="bg-slate-800 p-4 rounded mt-2">
            <LEAStatus id={params.id} />
          </div>
        </section>
      </div>
    </main>
  )
}
