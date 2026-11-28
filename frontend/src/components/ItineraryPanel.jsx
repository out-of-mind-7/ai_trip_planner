
import { useEffect, useState } from 'react'
import BudgetSummary from './BudgetSummary'
import RoadEstimates from './RoadEstimates'
import TripMap from './TripMap'

import {
  generateItinerary,
  getFullItinerary,
} from '../api/trips'

export default function ItineraryPanel({ tripId }) {
  const [days, setDays] = useState([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState('')
  const [budgetVersion, setBudgetVersion] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadItinerary() {
      try {
        const data = await getFullItinerary(
          tripId,
          controller.signal
        )

        if (!controller.signal.aborted) {
          setDays(data.itinerary_days || [])
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to load saved itinerary.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadItinerary()

    return () => controller.abort()
  }, [tripId])

  async function handleGenerate() {
    if (
      (days.length > 0 || error) &&
      !window.confirm(
        'Generate a new plan and replace any existing itinerary?'
      )
    ) {
      return
    }

    setGenerating(true)
    setError('')

    try {
      const data = await generateItinerary(tripId)

      setDays(data.days)

      // Refresh budget summary
      setBudgetVersion((previous) => previous + 1)

    } catch (err) {
      const detail = err.response?.data?.detail

      setError(
        typeof detail === 'string'
          ? detail
          : 'Unable to generate itinerary. Please try again.'
      )
    } finally {
      setGenerating(false)
    }
  }

  return (
    <section className="mt-8">

      {/* Generate itinerary button */}

      <button
        onClick={handleGenerate}
        disabled={loading || generating}
        className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 rounded-xl p-4 font-semibold transition"
      >
        {loading
          ? 'Loading saved itinerary...'
          : generating
            ? 'Generating your itinerary...'
            : days.length > 0
              ? 'Regenerate AI Itinerary'
              : 'Generate AI Itinerary'}
      </button>

      <p className="mt-2 text-sm text-slate-400">
        Generating a new itinerary replaces the existing plan.
      </p>

      {/* Loading and error states */}

      {generating && (
        <p className="mt-4 text-slate-400 animate-pulse">
          AI is planning your adventure...
        </p>
      )}

      {error && (
        <p role="alert" className="mt-4 text-red-400">
          {error}
        </p>
      )}

      {!loading && days.length === 0 && !generating && !error && (
        <p className="mt-6 text-slate-400 text-center">
          No itinerary yet. Generate your first travel plan.
        </p>
      )}

      {/* Budget summary */}

      {days.length > 0 && (
        <BudgetSummary
          key={`${tripId}-${budgetVersion}`}
          tripId={tripId}
        />
      )}

      {/* Attraction map */}

{days.length > 0 && (
  <TripMap days={days} />
)}

{/* Road travel estimates */}

{days.length > 0 && (
  <RoadEstimates
    key={`roads-${tripId}-${budgetVersion}`}
    tripId={tripId}
  />
)}

      {/* Day-by-day itinerary */}

      {days.length > 0 && (
        <div className="mt-8 space-y-6">

          <h2 className="text-3xl font-bold">
            Your Itinerary
          </h2>

          {[...days]
            .sort((a, b) => a.day_number - b.day_number)
            .map((day) => (
              <div
                key={day.id || day.day_number}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
              >

                <p className="text-emerald-400 font-semibold">
                  DAY {day.day_number}
                </p>

                <h3 className="text-xl font-bold mt-2">
                  {day.title}
                </h3>

                <div className="mt-6 space-y-4">

                  {[...day.activities]
                    .sort((a, b) =>
                      (a.start_time || '99:99').localeCompare(
                        b.start_time || '99:99'
                      )
                    )
                    .map((activity, index) => (
                      <div
                        key={activity.id || index}
                        className="bg-slate-800 rounded-xl p-4"
                      >

                        <div className="flex justify-between gap-4">

                          <p className="text-emerald-400 text-sm">
                            {activity.start_time?.slice(0, 5) || 'TBD'}
                            {' - '}
                            {activity.end_time?.slice(0, 5) || 'TBD'}
                          </p>

                          <span className="text-sm text-slate-400 capitalize">
                            {activity.activity_type}
                          </span>

                        </div>

                        <h4 className="font-semibold mt-2">
                          {activity.title}
                        </h4>

                        <p className="text-sm text-slate-400 mt-1">
                          {activity.location}
                        </p>

                        <p className="text-emerald-400 mt-3">
                          ₹{activity.estimated_cost.toLocaleString('en-IN')}
                        </p>

                        {activity.notes && (
                          <p className="text-sm text-slate-400 mt-2">
                            {activity.notes}
                          </p>
                        )}

                      </div>
                    ))}

                </div>
              </div>
            ))}

        </div>
      )}

    </section>
  )
}
