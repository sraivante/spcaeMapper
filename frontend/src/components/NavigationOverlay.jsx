import { distanceMeters, formatDistance, bearing, compassDirection } from '../utils/geometry'

export default function NavigationOverlay({ from, to, onClose }) {
  if (!from || !to) return null

  const dist = distanceMeters(from.latitude, from.longitude, to.latitude, to.longitude)
  const bear = bearing(from.latitude, from.longitude, to.latitude, to.longitude)
  const dir = compassDirection(bear)

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-4 z-[9998]">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Navigating to</p>
          <p className="text-lg font-semibold text-gray-800">{to.name}</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-indigo-600">{formatDistance(dist)}</p>
          <p className="text-sm text-gray-500">
            {dir} ({Math.round(bear)}°)
          </p>
        </div>
        <button
          onClick={onClose}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 text-sm"
        >
          Stop
        </button>
      </div>
    </div>
  )
}
