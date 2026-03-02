import { useState, useEffect } from 'react'
import { getAreas, createArea, deleteArea } from '../api/areaApi'
import AreaCard from '../components/AreaCard'
import ConfirmDialog from '../components/ConfirmDialog'

export default function Dashboard() {
  const [areas, setAreas] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [deleteId, setDeleteId] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    try {
      setAreas(await getAreas())
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!name.trim()) return
    await createArea({ name: name.trim(), description: description.trim() })
    setName('')
    setDescription('')
    setShowForm(false)
    load()
  }

  const handleDelete = async () => {
    await deleteArea(deleteId)
    setDeleteId(null)
    load()
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Mapping Areas</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 text-sm"
        >
          {showForm ? 'Cancel' : '+ New Area'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white p-5 rounded-lg shadow mb-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Area name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              autoFocus
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <button
            type="submit"
            className="mt-3 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 text-sm"
          >
            Create Area
          </button>
        </form>
      )}

      {loading ? (
        <p className="text-gray-400 text-center mt-12">Loading...</p>
      ) : areas.length === 0 ? (
        <p className="text-gray-400 text-center mt-12">
          No mapping areas yet. Create one to get started.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <AreaCard key={area.id} area={area} onDelete={setDeleteId} />
          ))}
        </div>
      )}

      {deleteId && (
        <ConfirmDialog
          message="Delete this mapping area and all its data?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  )
}
