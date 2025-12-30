"use client"

import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet.heat'

type Props = { points: Array<[number, number, number]>; radius?: number; blur?: number; intensity?: number }

export default function HeatLayer({ points, radius = 25, blur = 15, intensity = 1 }: Props) {
  const map = useMap()

  useEffect(() => {
    if (!map) return
    // apply intensity multiplier to the points
    const pts = points.map((p) => [p[0], p[1], Math.min(1, (p[2] || 0) * intensity)]) as Array<[number, number, number]>
    // @ts-ignore - leaflet.heat extends L
    const layer = (L as any).heatLayer(pts, { radius, blur, maxZoom: 10 }).addTo(map)
    return () => {
      map.removeLayer(layer)
    }
  }, [map, points])

  return null
}
