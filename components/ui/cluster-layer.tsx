"use client"

import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import type { DeliveryPartnerLocation } from '../../lib/types'

type Props = { partners: DeliveryPartnerLocation[]; onSelect?: (p: DeliveryPartnerLocation) => void }

export default function ClusterLayer({ partners, onSelect }: Props) {
  const map = useMap()

  useEffect(() => {
    if (!map) return

    let clusterGroup: any | null = null
    let isMounted = true

    // dynamically import leaflet and markercluster on the client only
    ;(async () => {
      const Lmod = await import('leaflet')
      // plugin attaches to leaflet global when imported
      await import('leaflet.markercluster')
      // import CSS by injecting link tags to avoid SSR issues
      const insertCss = (href: string) => {
        if (!document.querySelector(`link[href="${href}"]`)) {
          const link = document.createElement('link')
          link.rel = 'stylesheet'
          link.href = href
          document.head.appendChild(link)
        }
      }
      // Use CDN-hosted CSS for markercluster so dev server can fetch it reliably
      insertCss('https://unpkg.com/leaflet.markercluster/dist/MarkerCluster.css')
      insertCss('https://unpkg.com/leaflet.markercluster/dist/MarkerCluster.Default.css')

      const L = Lmod.default || Lmod
      if (!isMounted) return
      clusterGroup = (L as any).markerClusterGroup({ chunkedLoading: true, maxClusterRadius: 60 })

      const markers = partners.map((p) => {
        const m = (L as any).marker([p.lat, p.lng], {
          title: p.name,
        })
        const popupHtml = `<div style="min-width:220px"><div style="display:flex;gap:8px;align-items:center"><img src="${p.photoUrl || '/employer/marker-icon.png'}" style="width:40px;height:40px;border-radius:6px;object-fit:cover" /><div><strong>${p.name}</strong><div style="font-size:12px;color:#6b7280">${p.phone || ''}</div></div></div><div style="margin-top:6px">Status: ${p.status} • Rating: ${p.rating ?? '—'} • Vehicle: ${p.vehicle ?? '—'}</div><div>Tasks: ${p.tasks?.length ?? 0}</div></div>`
        m.bindPopup(popupHtml)
        m.bindTooltip(`<div style="font-weight:700">${p.name}</div>`, { permanent: false })
        // attach click to propagate selected partner to parent
        m.on('click', () => {
          if (typeof onSelect === 'function') onSelect(p)
        })
        return m
      })

      markers.forEach((m) => clusterGroup.addLayer(m))
      clusterGroup.addTo(map)
    })()

    return () => {
      isMounted = false
      if (clusterGroup) {
        try {
          map.removeLayer(clusterGroup)
        } catch (e) {
          // ignore
        }
      }
    }
  }, [map, partners, onSelect])

  return null
}
