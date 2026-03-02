import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getArea } from '../api/areaApi'
import { startSession, endSession, addPoints, getAreaPoints } from '../api/sessionApi'
import MapView from '../components/MapView'
import useGeolocation from '../hooks/useGeolocation'

export default function MappingMode() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [area, setArea] = useState(null)
  const [session, setSession] = useState(null)
  const [existingPoints, setExistingPoints] = useState([])
  const [status, setStatus] = useState('idle') // idle | mapping | saving
  const { position, trail, tracking, error, startTracking, stopTracking } = useGeolocation()
  const pendingPoints = useRef([])
  const flushTimer = useRef(null)

  useEffect(() => {
    Promise.all([getArea(id), getAreaPoints(id)])
      .then(([a, p]) => { setArea(a); setExistingPoints(p) })
      .catch(console.error)
  }, [id])

  // Batch-flush tracked points every 3 seconds
  useEffect(() => {
    if (!session || !tracking) return
    flushTimer.current = setInterval(() => {
      if (pendingPoints.current.length > 0) {
        const batch = [...pendingPoints.current]
        pendingPoints.current = []
        addPoints(session.id, batch).catch(console.error)
      }
    }, 3000)
    return () => clearInterval(flushTimer.current)
  }, [session, tracking])

  // Collect new trail points
  useEffect(() => {
    if (trail.length > 0 && session) {
      const latest = trail[trail.length - 1]
      pendingPoints.current.push({
        latitude: latest.latitude,
        longitude: latest.longitude,
      })
    }
  }, [trail.length, session])

  const handleStart = async () => {
    try {
      const s = await startSession(id)
      setSession(s)
      startTracking()
      setStatus('mapping')
    } catch (e) {
      alert('Failed to start session: ' + e.message)
    }
  }

  const handleStop = useCallback(async () => {
    setStatus('saving')
    stopTracking()
    // Flush remaining points
    if (pendingPoints.current.length > 0 && session) {
      try {
        await addPoints(session.id, [...pendingPoints.current])
        pendingPoints.current = []
      } catch (e) {
        console.error(e)
      }
    }
    if (session) {
      try {
        await endSession(session.id)
      } catch (e) {
        console.error(e)
      }
    }
    setStatus('idle')
    navigate(`/areas/${id}`)
  }, [session, stopTracking, id, navigate])

  if (!area) return <p className="text-center text-gray-400 mt-12">Loading...</p>

  return (
    <div className="flex flex-col h-[calc(100vh-80px)]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <Link to={`/areas/${id}`} className="text-indigo-600 hover:text-indigo-800 text-sm">&larr; Back</Link>
          <h1 className="text-xl font-bold text-gray-800">Mapping: {area.name}</h1>
        </div>
        <div className="flex items-center gap-3">
          {status === 'mapping' && (
            <span className="flex items-center gap-1.5 text-sm text-green-600">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Recording... ({trail.length} points)
            </span>
          )}
          {status === 'idle' && (
            <button
              onClick={handleStart}
              className="bg-green-500 text-white px-5 py-2 rounded hover:bg-green-600 text-sm font-medium"
            >
              Start Mapping
            </button>
          )}
          {status === 'mapping' && (
            <button
              onClick={handleStop}
              className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600 text-sm font-medium"
            >
              Stop Mapping
            </button>
          )}
          {status === 'saving' && (
            <span className="text-gray-400 text-sm">Saving...</span>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-2 rounded mb-3 text-sm">
          Location error: {error}
        </div>
      )}

      <div className="flex-1 rounded-lg overflow-hidden shadow">
        <MapView
          mappedPoints={existingPoints}
          trail={trail}
          currentPosition={position}
          followPosition={tracking}
        />
      </div>

      <div className="mt-3 text-xs text-gray-400 text-center">
        Walk around with your laptop to map the area. The path will be drawn in real-time.
        {position && (
          <span className="ml-2">
            Current: {position.latitude.toFixed(6)}, {position.longitude.toFixed(6)}
          </span>
        )}
      </div>
    </div>
  )
}
