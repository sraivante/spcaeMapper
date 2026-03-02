import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'

// Fix default marker icon issue with bundlers
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const stuffIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  className: 'hue-rotate-[200deg]',
})

const currentIcon = new L.DivIcon({
  html: '<div style="width:16px;height:16px;background:#4f46e5;border:3px solid white;border-radius:50%;box-shadow:0 0 6px rgba(0,0,0,0.3)"></div>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  className: '',
})

function FitBounds({ points }) {
  const map = useMap()
  const fitted = useRef(false)
  useEffect(() => {
    if (points.length > 0 && !fitted.current) {
      const bounds = L.latLngBounds(points.map((p) => [p.latitude, p.longitude]))
      map.fitBounds(bounds, { padding: [40, 40] })
      fitted.current = true
    }
  }, [points, map])
  return null
}

function FollowPosition({ position }) {
  const map = useMap()
  useEffect(() => {
    if (position) {
      map.setView([position.latitude, position.longitude], map.getZoom())
    }
  }, [position, map])
  return null
}

export default function MapView({
  center,
  trail = [],
  mappedPoints = [],
  stuffLocations = [],
  currentPosition = null,
  followPosition = false,
  onMapClick,
  navigateTo = null,
}) {
  const allPoints = [...mappedPoints, ...trail]
  const mapCenter = center || (allPoints.length > 0
    ? [allPoints[0].latitude, allPoints[0].longitude]
    : [20.5937, 78.9629])

  return (
    <MapContainer
      center={Array.isArray(mapCenter) ? mapCenter : [mapCenter.latitude, mapCenter.longitude]}
      zoom={18}
      className="h-full w-full rounded-lg"
      whenCreated={(map) => {
        if (onMapClick) {
          map.on('click', (e) => {
            onMapClick({ latitude: e.latlng.lat, longitude: e.latlng.lng })
          })
        }
      }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {allPoints.length > 0 && <FitBounds points={allPoints} />}
      {followPosition && currentPosition && <FollowPosition position={currentPosition} />}

      {/* Mapped area boundary lines */}
      {mappedPoints.length > 1 && (
        <Polyline
          positions={mappedPoints.map((p) => [p.latitude, p.longitude])}
          color="#6366f1"
          weight={3}
          opacity={0.7}
        />
      )}

      {/* Live tracking trail */}
      {trail.length > 1 && (
        <Polyline
          positions={trail.map((p) => [p.latitude, p.longitude])}
          color="#10b981"
          weight={4}
        />
      )}

      {/* Navigation line */}
      {navigateTo && currentPosition && (
        <Polyline
          positions={[
            [currentPosition.latitude, currentPosition.longitude],
            [navigateTo.latitude, navigateTo.longitude],
          ]}
          color="#ef4444"
          weight={3}
          dashArray="8 8"
        />
      )}

      {/* Current position marker */}
      {currentPosition && (
        <Marker
          position={[currentPosition.latitude, currentPosition.longitude]}
          icon={currentIcon}
        >
          <Popup>You are here</Popup>
        </Marker>
      )}

      {/* Stuff location markers */}
      {stuffLocations.map((s) => (
        <Marker key={s.id} position={[s.latitude, s.longitude]} icon={stuffIcon}>
          <Popup>
            <strong>{s.name}</strong>
            {s.description && <p className="text-xs mt-1">{s.description}</p>}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
