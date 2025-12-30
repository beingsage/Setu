import React from 'react'
import Link from 'next/link'
import { generateMockDeliveryPartners } from '../../../../../lib/mock-data'

export const metadata = {
  title: 'Worker profile',
}

type Props = { params: { id: string } }

export default function Page({ params }: Props) {
  const { id } = params
  // in production, fetch from DB; for demo, use mock generator
  const partners = generateMockDeliveryPartners('emp_001', 120)
  const p = partners.find((x) => x.id === id)

  if (!p) {
    return (
      <div>
        <h1 className="text-xl font-semibold">Worker not found</h1>
        <p className="mt-4">No worker with id <strong>{id}</strong> was found in demo data.</p>
        <p className="mt-4"><Link href="/employer/delivery-map" className="underline">Back to map</Link></p>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-start gap-6">
        <img src={p.photoUrl || '/employer/marker-icon.png'} alt={p.name} className="w-32 h-32 rounded-md object-cover" />
        <div>
          <h1 className="text-2xl font-semibold">{p.name}</h1>
          <div className="text-sm text-muted-foreground mt-1">ID: {p.id}</div>
          <div className="mt-3 flex gap-4">
            <div>Trust: <strong>{p.trustScore}</strong></div>
            <div>Rating: <strong>{p.rating}</strong></div>
            <div>Vehicle: <strong>{p.vehicle}</strong></div>
          </div>
          <div className="mt-3">Phone: <a href={`tel:${p.phone}`}>{p.phone}</a></div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6">
        <div className="rounded-lg border bg-white p-4">
          <h3 className="font-semibold">Live tasks</h3>
          <div className="mt-3">
            {p.tasks && p.tasks.length > 0 ? (
              <ul className="list-disc ml-5">
                {p.tasks.map((t) => (
                  <li key={t.id}><div className="font-medium">{t.title}</div><div className="text-xs text-muted-foreground">Started: {t.startedAt ? new Date(t.startedAt).toLocaleString() : '—'}</div></li>
                ))}
              </ul>
            ) : (
              <div className="text-sm text-muted-foreground">No active tasks</div>
            )}
          </div>
        </div>

        <div className="rounded-lg border bg-white p-4">
          <h3 className="font-semibold">Recent activity</h3>
          <div className="mt-3 text-sm text-muted-foreground">No recent incidents in demo data.</div>
        </div>
      </div>

      <div className="mt-6"><Link href="/employer/delivery-map" className="underline">Back to map</Link></div>
    </div>
  )
}
