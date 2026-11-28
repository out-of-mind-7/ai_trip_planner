
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deleteTrip } from '../api/trips'

export default function DeleteTripButton({ tripId }) {
  const navigate = useNavigate()

  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  async function handleDelete() {
    const confirmed = window.confirm(
      'Are you sure you want to delete this trip? This action cannot be undone.'
    )

    if (!confirmed) return

    setDeleting(true)
    setError('')

    try {
      await deleteTrip(tripId)

      navigate('/dashboard', { replace: true })
    } catch (err) {
      const detail = err.response?.data?.detail

      setError(
        typeof detail === 'string'
          ? detail
          : 'Unable to delete trip.'
      )
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div>
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 px-5 py-3 rounded-xl font-semibold disabled:opacity-50 transition"
      >
        {deleting ? 'Deleting...' : 'Delete Trip'}
      </button>

      {error && (
        <p role="alert" className="text-red-400 text-sm mt-2">
          {error}
        </p>
      )}
    </div>
  )
}
