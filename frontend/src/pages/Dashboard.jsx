
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getTrips } from '../api/trips'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const { logout } = useAuth()

  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchTrips() {
      try {
        const data = await getTrips(controller.signal)
        setTrips(data)
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to load trips. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchTrips()

    return () => controller.abort()
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <header className="border-b border-slate-800 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <h1 className="text-2xl font-bold text-emerald-400">
            TripWeaver
          </h1>

          <button
            onClick={logout}
            className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

          <div>
            <h2 className="text-3xl font-bold">
              My Trips
            </h2>

            <p className="text-slate-400 mt-2">
              Plan, explore and manage your adventures.
            </p>
          </div>

          <Link
            to="/trips/new"
            className="bg-emerald-500 hover:bg-emerald-600 px-5 py-3 rounded-lg font-semibold text-center transition"
          >
            + Create New Trip
          </Link>

        </div>

        {loading && (
          <p className="mt-8 text-slate-400">
            Loading trips...
          </p>
        )}

        {error && (
          <p className="mt-8 text-red-400">
            {error}
          </p>
        )}

        {!loading && !error && trips.length === 0 && (
          <div className="mt-8 border border-slate-800 rounded-2xl p-10 text-center">
            <p className="text-slate-400">
              You haven't created any trips yet.
            </p>
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

{trips.map((trip) => (
  <Link
    key={trip.id}
    to={`/trips/${trip.id}`}
    className="block bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500 transition"
  >
    <h3 className="text-2xl font-bold capitalize">
      {trip.city}
    </h3>

    <p className="mt-2 text-slate-400">
      {trip.origin || 'Origin not specified'}
    </p>

    <div className="mt-5 space-y-2 text-slate-300">
      <p>{trip.days} days</p>
      <p>{trip.travellers} travellers</p>

      <p className="text-emerald-400 font-semibold text-xl">
        ₹{(trip.budget_of_a_person * trip.travellers).toLocaleString('en-IN')}
      </p>
    </div>

    <p className="mt-5 text-emerald-400 text-sm">
      View trip →
    </p>
  </Link>
))}


        </div>

      </main>
    </div>
  )
}
