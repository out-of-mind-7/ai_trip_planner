
import { useEffect, useState } from 'react'
import { getRoadEstimates } from '../api/trips'

export default function RoadEstimates({ tripId }) {
  const [estimates, setEstimates] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchEstimates() {
      try {
        const data = await getRoadEstimates(
          tripId,
          controller.signal
        )

        if (!controller.signal.aborted) {
          setEstimates(data)
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to load road travel estimates.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchEstimates()

    return () => controller.abort()
  }, [tripId])

  return (
    <section className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold">
        Road Travel Estimates
      </h2>

      <p className="text-slate-400 mt-2">
        Estimated driving distances and travel times
        between attractions.
      </p>

      {loading && (
        <p className="mt-5 text-slate-400 animate-pulse">
          Checking road routes...
        </p>
      )}

      {error && (
        <p role="alert" className="mt-5 text-red-400">
          {error}
        </p>
      )}

      {estimates && (
        <div className="mt-6">

          <p className="text-sm text-slate-400 mb-5">
            Checked {estimates.checked_legs} of{' '}
            {estimates.eligible_legs} eligible routes
          </p>

          {estimates.routes.length === 0 && (
            <p className="text-slate-400">
              No road estimates available.
            </p>
          )}

          {estimates.checked_legs < estimates.eligible_legs && (
            <p className="text-amber-400 text-sm mb-4">
              Some routes have not been checked.
            </p>
          )}

          <div className="space-y-4">

            {estimates.routes.map((route, index) => (
              <div
                key={`${route.day}-${index}`}
                className="bg-slate-800 rounded-xl p-5"
              >

                <p className="text-emerald-400 font-semibold text-sm">
                  DAY {route.day}
                </p>

                <h3 className="font-semibold mt-3">
                  {route.from_activity}
                </h3>

                <p className="text-emerald-400 my-1">
                  ↓
                </p>

                <h3 className="font-semibold">
                  {route.to_activity}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">

                  <div>
                    <p className="text-sm text-slate-400">
                      Road distance
                    </p>

                    <p className="text-xl font-bold mt-1">
                      {route.road_distance_km != null
                        ? `${route.road_distance_km} km`
                        : 'Unavailable'}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">
                      Driving time
                    </p>

                    <p className="text-xl font-bold mt-1">
                      {route.driving_minutes != null
                        ? `${route.driving_minutes} min`
                        : 'Unavailable'}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">
                      Scheduled gap
                    </p>

                    <p className="text-xl font-bold mt-1">
                      {route.available_minutes != null
                        ? `${route.available_minutes} min`
                        : 'Unavailable'}
                    </p>
                  </div>

                </div>

                {route.road_travel_warning === true ? (
                  <div className="mt-4 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-lg p-3 text-sm">
                    ⚠ Not enough travel time between attractions.
                  </div>
                ) : route.road_travel_warning === false &&
                    route.driving_minutes != null &&
                    route.available_minutes != null ? (
                  <div className="mt-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg p-3 text-sm">
                    ✓ No road travel-time conflict detected
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-slate-400">
                    Travel-time verification unavailable.
                  </p>
                )}

              </div>
            ))}

          </div>

          <p className="text-xs text-slate-500 mt-5">
            Driving times are estimates and do not account
            for all traffic conditions or intermediate activities.
          </p>

        </div>
      )}

    </section>
  )
}
