import { Link } from 'react-router-dom'

export default function AreaCard({ area, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow p-5 flex flex-col gap-3">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{area.name}</h3>
          {area.description && (
            <p className="text-sm text-gray-500 mt-1">{area.description}</p>
          )}
        </div>
        <button
          onClick={() => onDelete(area.id)}
          className="text-red-400 hover:text-red-600 text-sm"
        >
          Delete
        </button>
      </div>
      <div className="flex gap-4 text-xs text-gray-400">
        <span>{area.sessionCount} session(s)</span>
        <span>{area.stuffCount} item(s)</span>
      </div>
      <div className="flex gap-2 mt-auto">
        <Link
          to={`/areas/${area.id}`}
          className="flex-1 text-center bg-indigo-50 text-indigo-600 py-2 rounded hover:bg-indigo-100 text-sm font-medium"
        >
          View
        </Link>
        <Link
          to={`/areas/${area.id}/map`}
          className="flex-1 text-center bg-green-50 text-green-600 py-2 rounded hover:bg-green-100 text-sm font-medium"
        >
          Map
        </Link>
      </div>
    </div>
  )
}
