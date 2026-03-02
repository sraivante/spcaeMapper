import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { searchStuff } from '../api/stuffApi'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    try {
      setResults(await searchStuff(query.trim()))
      setSearched(true)
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Search Stuff</h1>

      <form onSubmit={handleSearch} className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by name or description..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 border rounded px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          autoFocus
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 text-sm"
        >
          Search
        </button>
      </form>

      {loading && <p className="text-gray-400 text-center">Searching...</p>}

      {searched && !loading && results.length === 0 && (
        <p className="text-gray-400 text-center mt-8">No items found matching "{query}"</p>
      )}

      {results.length > 0 && (
        <div className="space-y-3">
          {results.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center cursor-pointer hover:shadow"
              onClick={() => navigate(`/areas/${item.areaId}`)}
            >
              <div>
                <p className="font-medium text-gray-800">{item.name}</p>
                {item.description && (
                  <p className="text-sm text-gray-400">{item.description}</p>
                )}
                <p className="text-xs text-indigo-500 mt-1">Area: {item.areaName}</p>
              </div>
              <div className="text-xs text-gray-400">
                {item.latitude.toFixed(6)}, {item.longitude.toFixed(6)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
