"use client"

import React, { useEffect, useMemo, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import ClusterLayer from './cluster-layer'
import WorkerDetailsDrawer from './worker-details-drawer'
import type { DeliveryPartnerLocation } from '../../lib/types'

// react-leaflet is SSR-unfriendly; dynamically import map components
const MapContainer = dynamic(() => import('react-leaflet').then(m => m.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import('react-leaflet').then(m => m.TileLayer), { ssr: false })
const Marker = dynamic(() => import('react-leaflet').then(m => m.Marker), { ssr: false })
const Popup = dynamic(() => import('react-leaflet').then(m => m.Popup), { ssr: false })
const Tooltip = dynamic(() => import('react-leaflet').then(m => m.Tooltip), { ssr: false })

import 'leaflet/dist/leaflet.css'
// don't import 'leaflet' at module scope — it references `window` during SSR; create icon lazily

const centerIndia: [number, number] = [22.0, 78.0]

type Props = { enterpriseId?: string }

export default function DeliveryMap({ enterpriseId = 'emp_001' }: Props) {
  const [partners, setPartners] = useState<DeliveryPartnerLocation[]>([])
  const [showHeat, setShowHeat] = useState(false)
  const [showClusters, setShowClusters] = useState(true)
  const [selected, setSelected] = useState<DeliveryPartnerLocation | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [query, setQuery] = useState('')
  const evtSrcRef = useRef<EventSource | null>(null)

  useEffect(() => {
    // load initial snapshot
    fetch(`/api/employer/delivery/list?enterpriseId=${enterpriseId}`)
      .then((r) => r.json())
      .then((d) => setPartners(d.data || []))

    // connect SSE stream
    const es = new EventSource(`/api/employer/delivery/stream?enterpriseId=${enterpriseId}`)
    evtSrcRef.current = es
    es.addEventListener('initial', (e: MessageEvent) => {
      const payload = JSON.parse(e.data)
      setPartners(payload)
    })
    es.addEventListener('update', (e: MessageEvent) => {
      const payload = JSON.parse(e.data)
      setPartners(payload)
    })
    es.onerror = () => {
      // reconnect logic could be added
      es.close()
      evtSrcRef.current = null
    }
    return () => {
      es.close()
    }
  }, [enterpriseId])

  const heatPoints = useMemo(() => {
    // heat plugin expects [lat, lng, intensity]
    return partners.map((p) => [p.lat, p.lng, (p.confidence ?? 50) / 100]) as [number, number, number][]
  }, [partners])

  const [heatIntensity, setHeatIntensity] = useState(1)
  const [heatRadius, setHeatRadius] = useState(25)

  const HeatLayer = dynamic(() => import('./heat-layer'), { ssr: false })

  // simple custom icon created lazily (avoids SSR window errors)
  const [icon, setIcon] = useState<any>(null)
  useEffect(() => {
    let mounted = true
    ;(async () => {
      const Lmod = await import('leaflet')
      const L = Lmod.default || Lmod
      if (!mounted) return
      // ensure default icon URLs point to our public assets (avoids Leaflet trying to fetch /marker-icon.png from current route)
      try {
        // point to absolute public assets to avoid Leaflet requesting icons
        // relative to current route (which caused /employer/marker-icon.png 404s)
        const defaultOpts: any = (L.Icon.Default as any)?.prototype?.options || (L.Icon.Default as any).options
        defaultOpts.iconUrl = defaultOpts.iconUrl || '/employer/marker-icon.png'
        defaultOpts.iconRetinaUrl = defaultOpts.iconRetinaUrl || '/employer/marker-icon.png'
        defaultOpts.shadowUrl = defaultOpts.shadowUrl || '/employer/marker-shadow.png'
        L.Icon.Default.mergeOptions(defaultOpts)
      } catch (e) {
        // ignore if mergeOptions isn't available
      }
      setIcon(new L.DivIcon({ className: 'dp-marker', html: '<span style="font-size:14px">📦</span>' }))
    })()
    return () => {
      mounted = false
    }
  }, [])

  // filtered partners by search query
  const filtered = partners.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div style={{ height: '80vh', width: '100%', position: 'relative' }}>
      <div style={{ position: 'absolute', zIndex: 1000, top: 8, right: 8, background: 'white', padding: 8, borderRadius: 8, display: 'flex', gap: 8, alignItems: 'center' }}>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input type="checkbox" checked={showHeat} onChange={() => setShowHeat((s) => !s)} /> Show heat zones
        </label>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input type="checkbox" checked={showClusters} onChange={() => setShowClusters((s) => !s)} /> Cluster markers
        </label>
        <select value={enterpriseId} onChange={(e) => window.location.search = `?enterpriseId=${e.target.value}`}>
          <option value="emp_001">Zomato (emp_001)</option>
          <option value="emp_002">Swiggy (emp_002)</option>
          <option value="emp_003">Amazon (emp_003)</option>
        </select>
        <div style={{ fontSize: 12 }}>{filtered.length}/{partners.length} shown</div>
        <input placeholder="Search by name" value={query} onChange={(e) => setQuery(e.target.value)} style={{padding:6,borderRadius:6,border:'1px solid #e6eef6'}} />
      </div>

      <MapContainer center={centerIndia} zoom={5} maxZoom={18} style={{ height: '100%', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* markers or cluster layer */}
        {showClusters ? (
          <ClusterLayer partners={filtered} onSelect={(p) => { setSelected(p); setDrawerOpen(true) }} />
        ) : (
          <>
            {filtered.map((p) => (
              <Marker key={p.id} position={[p.lat, p.lng]} icon={icon as any} eventHandlers={{ click: () => { setSelected(p); setDrawerOpen(true) } }}>
            <Tooltip direction="top" offset={[0, -10]} opacity={0.9} permanent={false}>
              <div style={{ minWidth: 160 }}>
                <div style={{ fontWeight: 700 }}>{p.name}</div>
                <div>Status: <strong>{p.status}</strong></div>
                <div>Tasks: {p.tasks?.length ?? 0}</div>
                <div>Conf: {p.confidence ?? '—'}%</div>
              </div>
            </Tooltip>
            <Popup>
              <div style={{ minWidth: 260 }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <img src={p.photoUrl || '/employer/marker-icon.png'} alt={p.name} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                    <div style={{ fontSize: 13, color: '#6b7280' }}>{p.phone ?? ''}</div>
                    <div style={{ marginTop: 6, fontSize: 13 }}><strong>Status:</strong> {p.status} • <strong>Rating:</strong> {p.rating ?? '—'}</div>
                    <div style={{ fontSize: 13 }}><strong>Vehicle:</strong> {p.vehicle ?? '—'}</div>
                    <div style={{ marginTop: 8 }}><strong>Updated:</strong> {new Date(p.updatedAt).toLocaleString()}</div>
                  </div>
                </div>
                <div style={{ marginTop: 8 }}>
                  <strong>Tasks</strong>
                  <ul>
                    {p.tasks && p.tasks.length > 0 ? (
                      p.tasks.map((t) => <li key={t.id}>{t.title}</li>)
                    ) : (
                      <li>No live tasks</li>
                    )}
                  </ul>
                </div>
                <div style={{ marginTop: 8 }}>
                  <button onClick={() => { setSelected(p); setDrawerOpen(true) }} style={{ padding: '6px 8px', borderRadius: 6, background: '#0ea5e9', color: 'white', marginTop: 6 }}>View details</button>
                </div>
              </div>
            </Popup>
          </Marker>
            ))}
            </>
          )}

          {/* heat plugin */}
        {showHeat && <HeatLayer points={heatPoints} intensity={heatIntensity} radius={heatRadius} />}
      </MapContainer>

      {/* legend */}
      <div style={{ position: 'absolute', left: 12, bottom: 12, zIndex: 1200 }}>
        <div className="bg-white p-2 rounded shadow-sm text-sm" style={{ minWidth: 220 }}>
          <div className="flex items-center justify-between"><div className="font-semibold">Legend</div><div title="Heat intensity shows concentration/confidence and can be adjusted with the slider">ⓘ</div></div>
          <div className="mt-2 flex items-center gap-2"><div style={{ width:12, height:12, background:'#10b981', borderRadius:4 }} /> <div>Active / On task</div></div>
          <div className="mt-1 flex items-center gap-2"><div style={{ width:12, height:12, background:'#f59e0b', borderRadius:4 }} /> <div>Idle</div></div>
          <div className="mt-1 flex items-center gap-2"><div style={{ width:12, height:12, background:'#ef4444', borderRadius:4 }} /> <div>Alert</div></div>
          <div className="mt-3">
            <div className="text-xs text-muted-foreground">Heat intensity</div>
            <input aria-label="Heat intensity" type="range" min={0.2} max={3} step={0.1} value={heatIntensity} onChange={(e) => setHeatIntensity(Number(e.target.value))} />
            <div className="text-xs text-muted-foreground mt-1">Radius</div>
            <input aria-label="Heat radius" type="range" min={10} max={60} step={1} value={heatRadius} onChange={(e) => setHeatRadius(Number(e.target.value))} />
          </div>
          <div className="mt-2 text-xs text-muted-foreground">Heat intensity multiplies confidence; use sliders to tune the visualization</div>
        </div>
      </div>

      {/* legend */}
      <div style={{ position: 'absolute', left: 12, bottom: 12, zIndex: 1200 }}>
        <div className="bg-white p-2 rounded shadow-sm text-sm" style={{ minWidth: 180 }}>
          <div className="font-semibold">Legend</div>
          <div className="mt-2 flex items-center gap-2"><div style={{ width:12, height:12, background:'#10b981', borderRadius:4 }} /> <div>Active / On task</div></div>
          <div className="mt-1 flex items-center gap-2"><div style={{ width:12, height:12, background:'#f59e0b', borderRadius:4 }} /> <div>Idle</div></div>
          <div className="mt-1 flex items-center gap-2"><div style={{ width:12, height:12, background:'#ef4444', borderRadius:4 }} /> <div>Alert</div></div>
          <div className="mt-2 text-xs text-muted-foreground">Heat intensity shows concentration/confidence</div>
        </div>
      </div>

      {/* worker details drawer */}
      <WorkerDetailsDrawer partner={selected} open={drawerOpen} onOpenChange={(v) => setDrawerOpen(v)} />
    </div>
  )
}

// Note: heat rendering moved to `HeatLayer` (leaflet.heat)
