
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getTrip, updateTrip } from '../api/trips'

const initialForm = {
  city: '',
  origin: '',
  travellers: '1',
  budget_of_a_person: '',
  days: '1',
  start_date: '',
  end_date: '',
  preferences: '',
  transport_preference: '',
}

export default function EditTrip() {
  const { tripId } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchTrip() {
      setLoading(true)
      setError('')

      try {
        const trip = await getTrip(tripId, controller.signal)

        if (controller.signal.aborted) return

        setForm({
          city: trip.city || '',
          origin: trip.origin || '',
          travellers: String(trip.travellers ?? 1),
          budget_of_a_person: String(trip.budget_of_a_person ?? ''),
          days: String(trip.days ?? 1),
          start_date: trip.start_date || '',
          end_date: trip.end_date || '',
          preferences: trip.preferences || '',
          transport_preference: trip.transport_preference || '',
        })
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to load trip details. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchTrip()

    return () => controller.abort()
  }, [tripId])

  function handleChange(event) {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (
      !form.city.trim() ||
      !form.origin.trim() ||
      !form.budget_of_a_person ||
      !form.travellers ||
      !form.days
    ) {
      setError('Please fill in all required fields.')
      return
    }

    if (
      form.start_date &&
      form.end_date &&
      form.end_date < form.start_date
    ) {
      setError('End date cannot be before start date.')
      return
    }

    const tripData = {
      city: form.city.trim(),
      origin: form.origin.trim(),
      travellers: Number(form.travellers),
      budget_of_a_person: Number(form.budget_of_a_person),
      days: Number(form.days),
      start_date: form.start_date || null,
      end_date: form.end_date || null,
      preferences: form.preferences.trim(),
      transport_preference: form.transport_preference.trim(),
    }

    if (
      tripData.travellers < 1 ||
      tripData.budget_of_a_person <= 0 ||
      tripData.days < 1
    ) {
      setError('Travellers and days must be at least 1, and budget must be greater than 0.')
      return
    }

    setSaving(true)

    try {
      await updateTrip(tripId, tripData)
      navigate(`/trips/${tripId}`)
    } catch (err) {
      const detail = err.response?.data?.detail

      if (Array.isArray(detail)) {
        setError(detail.map((item) => item.msg).join(', '))
      } else {
        setError(
          typeof detail === 'string'
            ? detail
            : 'Unable to update trip. Please try again.'
        )
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading trip details...
      </div>
    )
  }

  if (error && !form.city) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-6">
        <main className="max-w-2xl mx-auto">
          <p className="text-red-400 mb-4">{error}</p>
          <Link to="/dashboard" className="text-emerald-400 hover:underline">
            Back to dashboard
          </Link>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <main className="max-w-2xl mx-auto">
        <Link
          to={`/trips/${tripId}`}
          className="text-emerald-400 hover:text-emerald-300"
        >
          ← Back to trip
        </Link>

        <h1 className="text-3xl font-bold mt-6 mb-2">Edit Trip</h1>
        <p className="text-slate-400 mb-8">
          Update your trip details below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5"
        >
          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Destination *
            </label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500"
              placeholder="e.g. Munnar"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Starting location *
            </label>
            <input
              name="origin"
              value={form.origin}
              onChange={handleChange}
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500"
              placeholder="e.g. Vatakara"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Number of travellers *
              </label>
              <input
                type="number"
                name="travellers"
                min="1"
                value={form.travellers}
                onChange={handleChange}
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Budget per person (₹) *
              </label>
              <input
                type="number"
                name="budget_of_a_person"
                min="1"
                value={form.budget_of_a_person}
                onChange={handleChange}
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500"
                placeholder="e.g. 5000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Trip duration (days) *
            </label>
            <input
              type="number"
              name="days"
              min="1"
              value={form.days}
              onChange={handleChange}
              required
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Start date
              </label>
              <input
                type="date"
                name="start_date"
                value={form.start_date}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">
                End date
              </label>
              <input
                type="date"
                name="end_date"
                value={form.end_date}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Preferences
            </label>
            <textarea
              name="preferences"
              value={form.preferences}
              onChange={handleChange}
              rows="3"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500"
              placeholder="Nature, food, adventure..."
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Transport preference
            </label>
            <input
              name="transport_preference"
              value={form.transport_preference}
              onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-emerald-500"
              placeholder="e.g. Car, bike, public transport"
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-semibold rounded-lg py-3 transition"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>

            <Link
              to={`/trips/${tripId}`}
              className="px-5 py-3 rounded-lg border border-slate-700 hover:bg-slate-800 text-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </main>
    </div>
  )
}
