'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Polyline, useMap } from 'react-leaflet'
import { createClient } from '@/lib/supabase/client'
import 'leaflet/dist/leaflet.css'

type LatLng = [number, number]

type GpxStats = { points: LatLng[]; distanceKm: number; elevationGainM: number }

function haversineKm(a: LatLng, b: LatLng): number {
  const R = 6371
  const dLat = (b[0] - a[0]) * Math.PI / 180
  const dLon = (b[1] - a[1]) * Math.PI / 180
  const lat1 = a[0] * Math.PI / 180
  const lat2 = b[0] * Math.PI / 180
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x))
}

function parseGpx(xml: string): GpxStats {
  const doc = new DOMParser().parseFromString(xml, 'text/xml')
  const points: LatLng[] = []
  const elevations: number[] = []

  doc.querySelectorAll('trkpt').forEach(pt => {
    const lat = parseFloat(pt.getAttribute('lat') ?? '')
    const lon = parseFloat(pt.getAttribute('lon') ?? '')
    const ele = parseFloat(pt.querySelector('ele')?.textContent ?? '')
    if (!isNaN(lat) && !isNaN(lon)) {
      points.push([lat, lon])
      elevations.push(isNaN(ele) ? NaN : ele)
    }
  })

  let distanceKm = 0
  let elevationGainM = 0
  for (let i = 1; i < points.length; i++) {
    distanceKm += haversineKm(points[i - 1], points[i])
    if (!isNaN(elevations[i]) && !isNaN(elevations[i - 1])) {
      const diff = elevations[i] - elevations[i - 1]
      if (diff > 0) elevationGainM += diff
    }
  }

  return { points, distanceKm, elevationGainM }
}

function FitBounds({ points }: { points: LatLng[] }) {
  const map = useMap()
  useEffect(() => {
    if (points.length > 1) map.fitBounds(points, { padding: [20, 20] })
  }, [map, points])
  return null
}

export function RouteMap({ gpxPath }: { gpxPath: string }) {
  const [stats, setStats] = useState<GpxStats | null>(null)
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading')
  const [errMsg, setErrMsg] = useState('')

  useEffect(() => {
    const supabase = createClient()
    supabase.storage.from('gpx-routes').download(gpxPath).then(({ data, error }) => {
      if (error || !data) { setErrMsg('GPX konnte nicht geladen werden.'); setStatus('error'); return }
      data.text().then(xml => {
        const parsed = parseGpx(xml)
        if (parsed.points.length === 0) { setErrMsg('Keine Trackpunkte gefunden.'); setStatus('error'); return }
        setStats(parsed)
        setStatus('ok')
      })
    })
  }, [gpxPath])

  if (status === 'loading') {
    return (
      <div className="h-56 bg-cream-100 rounded-lg flex items-center justify-center text-sm text-primary-500 animate-pulse">
        Karte wird geladen…
      </div>
    )
  }
  if (status === 'error') {
    return (
      <div className="h-56 bg-red-50 rounded-lg flex items-center justify-center text-sm text-red-500">
        {errMsg}
      </div>
    )
  }

  const { points, distanceKm, elevationGainM } = stats!

  return (
    <div className="space-y-2">
      <div className="flex gap-4 text-sm font-medium text-primary-700">
        <span>📏 {distanceKm.toFixed(1)} km</span>
        {elevationGainM > 0 && <span>⛰ {Math.round(elevationGainM)} hm</span>}
      </div>
      <div className="h-64 rounded-lg overflow-hidden border border-cream-200">
        <MapContainer center={points[0]} zoom={13} className="h-full w-full" zoomControl>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Polyline positions={points} color="#d44515" weight={3} opacity={0.9} />
          <FitBounds points={points} />
        </MapContainer>
      </div>
    </div>
  )
}
