
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getTrip } from '../api/trips'
import DeleteTripButton from '../components/DeleteTripButton'
import ItineraryPanel from '../components/ItineraryPanel'

export default function TripDetails() {
  const { tripId } = useParams()

  const [trip, setTrip] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchTrip() {
      setLoading(true)
      setError('')
      setTrip(null)

      try {
        const data = await getTrip(
          tripId,
          controller.signal
        )

        if (!controller.signal.aborted) {
          setTrip(data)
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to load trip details.')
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

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">

      <main className="max-w-5xl mx-auto">

        <Link
          to="/dashboard"
          className="text-emerald-400 hover:text-emerald-300"
        >
          ← Back to dashboard
        </Link>

        {loading && (
          <p className="mt-8 text-slate-400">
            Loading trip...
          </p>
        )}

        {error && (
          <p role="alert" className="mt-8 text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && trip && (
          <>
            <h1 className="mt-6 text-4xl font-bold capitalize">
              {trip.city}
            </h1>

            <p className="mt-2 text-slate-400">
              Starting from {trip.origin || 'Not specified'}
            </p>

            {/* Trip overview */}

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">

              <div className="bg-slate-900 rounded-xl p-5">
                <p className="text-slate-400">
                  Duration
                </p>

                <h2 className="text-2xl font-bold">
                  {trip.days} days
                </h2>
              </div>

              <div className="bg-slate-900 rounded-xl p-5">
                <p className="text-slate-400">
                  Travellers
                </p>

                <h2 className="text-2xl font-bold">
                  {trip.travellers}
                </h2>
              </div>

              <div className="bg-slate-900 rounded-xl p-5">
                <p className="text-slate-400">
                  Total budget
                </p>

                <h2 className="text-2xl font-bold text-emerald-400">
                  ₹{(
                    trip.travellers *
                    trip.budget_of_a_person
                  ).toLocaleString('en-IN')}
                </h2>
              </div>

            </div>

            {/* Trip information */}

            <div className="mt-8 bg-slate-900 rounded-xl p-6 space-y-3">

              <h2 className="text-xl font-semibold">
                Trip information
              </h2>

              <p>
                Start date: {trip.start_date || 'Not specified'}
              </p>

              <p>
                End date: {trip.end_date || 'Not specified'}
              </p>

              <p>
                Transport: {trip.transport_preference || 'Not specified'}
              </p>

              <p>
                Preferences: {trip.preferences || 'None'}
              </p>

            </div>

            {/* Trip management */}

            <div className="flex justify-end gap-3 mt-6">
  <Link
    to={`/trips/${tripId}/edit`}
    className="px-5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold"
  >
    Edit Trip
  </Link>

  <DeleteTripButton key={tripId} tripId={tripId} />
</div>

            {/* AI itinerary generation */}

            <ItineraryPanel
              key={tripId}
              tripId={tripId}
            />

          </>
        )}

      </main>

    </div>
  )
}
