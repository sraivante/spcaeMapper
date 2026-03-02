import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getArea } from '../api/areaApi'
import { getSessions, deleteSession, getAreaPoints } from '../api/sessionApi'
import { getStuffForArea, addStuff, deleteStuff } from '../api/stuffApi'
import MapView from '../components/MapView'
import StuffForm from '../components/StuffForm'
import NavigationOverlay from '../components/NavigationOverlay'
import ConfirmDialog from '../components/ConfirmDialog'
import useGeolocation from '../hooks/useGeolocation'

export default function AreaDetail() {
  const { id } = useParams()
  const [area, setArea] = useState(null)
  const [sessions, setSessions] = useState([])
  const [stuff, setStuff] = useState([])
  const [points, setPoints] = useState([])
  const [showStuffForm, setShowStuffForm] = useState(false)
  const [stuffPosition, setStuffPosition] = useState(null)
  const [deleteSessionId, setDeleteSessionId] = useState(null)
  const [deleteStuffId, setDeleteStuffId] = useState(null)
  const [navigateTo, setNavigateTo] = useState(null)
  const { position, getCurrentPosition } = useGeolocation()

  const load = useCallback(async () => {
    try {
      const [a, s, st, p] = await Promise.all([
        getArea(id),
        getSessions(id),
        getStuffForArea(id),
        getAreaPoints(id),
      ])
      setArea(a)
      setSessions(s)
      setStuff(st)
      setPoints(p)
    } catch (e) {
      console.error(e)
    }
  }, [id])

  useEffect(() => { load() }, [load])

  const handleMapClick = (pos) => {
    setStuffPosition(pos)
    setShowStuffForm(true)
  }

  const handleSaveStuff = async (data) => {
    await addStuff(id, data)
    setShowStuffForm(false)
    setStuffPosition(null)
    load()
  }

  const handleDeleteSession = async () => {
    await deleteSession(deleteSessionId)
    setDeleteSessionId(null)
    load()
  }

  const handleDeleteStuff = async () => {
    await deleteStuff(deleteStuffId)
    setDeleteStuffId(null)
    load()
  }

  const handleNavigate = async (item) => {
    try {
      await getCurrentPosition()
      setNavigateTo(item)
    } catch {
      alert('Unable to get your current position')
    }
  }

  if (!area) return <p className="text-center text-gray-400 mt-12">Loading...</p>

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <Link to="/" className="text-indigo-600 hover:text-indigo-800 text-sm">&larr; Back</Link>
        <h1 className="text-2xl font-bold text-gray-800">{area.name}</h1>
      </div>
      {area.description && <p className="text-gray-500 mb-4">{area.description}</p>}

      {/* Map */}
      <div className="h-[400px] rounded-lg overflow-hidden shadow mb-6">
        <MapView
          mappedPoints={points}
          stuffLocations={stuff}
          currentPosition={position}
          navigateTo={navigateTo}
          onMapClick={handleMapClick}
        />
      </div>

      <div className="flex gap-3 mb-6">
        <Link
          to={`/areas/${id}/map`}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 text-sm"
        >
          Start Mapping
        </Link>
        <button
          onClick={() => {
            getCurrentPosition().then(pos => {
              setStuffPosition(pos)
              setShowStuffForm(true)
            }).catch(() => alert('Unable to get position. Click on the map instead.'))
          }}
          className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 text-sm"
        >
          Mark Stuff at My Location
        </button>
      </div>

      {/* Mapping sessions */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            Mapping Sessions ({sessions.length})
          </h2>
          {sessions.length === 0 ? (
            <p className="text-gray-400 text-sm">No mapping sessions yet.</p>
          ) : (
            <div className="space-y-2">
              {sessions.map((s, i) => (
                <div key={s.id} className="bg-white p-3 rounded shadow-sm flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      Session #{sessions.length - i}
                      <span className={`ml-2 text-xs px-2 py-0.5 rounded ${
                        s.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {s.status}
                      </span>
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(s.startedAt).toLocaleString()} &middot; {s.pointCount} points
                    </p>
                  </div>
                  <button
                    onClick={() => setDeleteSessionId(s.id)}
                    className="text-red-400 hover:text-red-600 text-xs"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stuff locations */}
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            Stuff Locations ({stuff.length})
          </h2>
          {stuff.length === 0 ? (
            <p className="text-gray-400 text-sm">No items marked yet. Click on the map to mark stuff.</p>
          ) : (
            <div className="space-y-2">
              {stuff.map((s) => (
                <div key={s.id} className="bg-white p-3 rounded shadow-sm flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-700">{s.name}</p>
                    {s.description && <p className="text-xs text-gray-400">{s.description}</p>}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleNavigate(s)}
                      className="text-indigo-500 hover:text-indigo-700 text-xs"
                    >
                      Navigate
                    </button>
                    <button
                      onClick={() => setDeleteStuffId(s.id)}
                      className="text-red-400 hover:text-red-600 text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showStuffForm && stuffPosition && (
        <StuffForm
          position={stuffPosition}
          onSave={handleSaveStuff}
          onCancel={() => { setShowStuffForm(false); setStuffPosition(null) }}
        />
      )}

      {navigateTo && position && (
        <NavigationOverlay
          from={position}
          to={navigateTo}
          onClose={() => setNavigateTo(null)}
        />
      )}

      {deleteSessionId && (
        <ConfirmDialog
          message="Delete this mapping session and its points?"
          onConfirm={handleDeleteSession}
          onCancel={() => setDeleteSessionId(null)}
        />
      )}

      {deleteStuffId && (
        <ConfirmDialog
          message="Delete this stuff location?"
          onConfirm={handleDeleteStuff}
          onCancel={() => setDeleteStuffId(null)}
        />
      )}
    </div>
  )
}
