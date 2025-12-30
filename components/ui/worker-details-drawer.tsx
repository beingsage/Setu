"use client"

import * as React from 'react'
import Link from 'next/link'
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from './drawer'
import type { DeliveryPartnerLocation } from '../../lib/types'

type Props = {
  partner: DeliveryPartnerLocation | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function WorkerDetailsDrawer({ partner, open, onOpenChange }: Props) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="data-[vaul-drawer-direction=right]:w-[420px]">
        <DrawerHeader>
          <DrawerTitle>{partner ? partner.name : 'Worker details'}</DrawerTitle>
          <DrawerDescription>Details and recent activity for the selected worker</DrawerDescription>
        </DrawerHeader>

        <div className="p-4">
          <div className="flex items-start gap-4">
            <img src={partner?.photoUrl || '/employer/marker-icon.png'} alt={partner?.name} className="h-16 w-16 rounded-md object-cover" />
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm text-muted-foreground">ID: {partner?.id}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm">Trust</div>
                  <div className="font-bold text-primary">{partner?.trustScore ?? '—'}</div>
                </div>
              </div>
              <div className="mt-2 text-sm text-muted-foreground">
                <div>Rating: <strong>{partner?.rating ?? '—'}</strong> • Vehicle: <strong>{partner?.vehicle ?? '—'}</strong></div>
                <div>Last active: <strong>{partner?.lastActiveAt ? new Date(partner.lastActiveAt).toLocaleString() : '—'}</strong></div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="bg-muted p-3 rounded">
              <div className="text-xs text-muted-foreground">Phone</div>
              <div className="font-medium"><a href={`tel:${partner?.phone}`}>{partner?.phone ?? '—'}</a></div>
            </div>
            <div className="bg-muted p-3 rounded">
              <div className="text-xs text-muted-foreground">Deliveries</div>
              <div className="font-medium">{partner?.totalDeliveries ?? 0}</div>
            </div>
            <div className="bg-muted p-3 rounded">
              <div className="text-xs text-muted-foreground">Confidence</div>
              <div className="font-medium">{partner?.confidence ?? '—'}%</div>
            </div>
            <div className="bg-muted p-3 rounded">
              <div className="text-xs text-muted-foreground">Accuracy</div>
              <div className="font-medium">{partner?.accuracy ?? '—'} m</div>
            </div>
          </div>

          <div className="mt-4">
            <h4 className="text-sm font-semibold">Live tasks</h4>
            <div className="mt-2 text-sm">
              {partner?.tasks && partner.tasks.length > 0 ? (
                <ul className="list-disc ml-5">
                  {partner.tasks.map((t) => (
                    <li key={t.id}>
                      <div className="font-medium">{t.title}</div>
                      <div className="text-muted-foreground text-xs">Started: {t.startedAt ? new Date(t.startedAt).toLocaleString() : '—'}</div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-sm text-muted-foreground">No active tasks</div>
              )}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-semibold">Recent activity</h4>
            <div className="mt-2 text-sm text-muted-foreground">No recent incidents in demo data.</div>
          </div>
        </div>

        <DrawerFooter>
          <div className="flex gap-2">
            <DrawerClose className="btn">Close</DrawerClose>
            <Link href={`/employer/workers/${partner?.id}`} className="btn btn-primary ml-auto">View full profile</Link>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
