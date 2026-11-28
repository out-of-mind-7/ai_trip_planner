
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createTrip } from '../api/trips'

export default function CreateTrip() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    city: '',
    origin: '',
    travellers: 1,
    budget_of_a_person: 2500,
    days: 3,
    start_date: '',
    end_date: '',
    preferences: '',
    transport_preference: 'car',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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
    setLoading(true)

    try {
      await createTrip({
        ...form,
        travellers: Number(form.travellers),
        days: Number(form.days),
        budget_of_a_person: Number(form.budget_of_a_person),
        start_date: form.start_date || null,
        end_date: form.end_date || null,
      })

      navigate('/dashboard')

    } catch (err) {
      const detail = err.response?.data?.detail

      if (Array.isArray(detail)) {
        setError(
          detail.map((item) => item.msg).join(' | ')
        )
      } else {
        setError(
          typeof detail === 'string'
            ? detail
            : 'Unable to create trip. Please try again.'
        )
      }
    } finally {
      setLoading(false)
    }
  }

  const inputStyle =
    'w-full mt-2 bg-slate-800 border border-slate-700 rounded-lg p-3 text-white'

  const fields = [
    { name: 'city', label: 'Destination', type: 'text', required: true },
    { name: 'origin', label: 'Starting location', type: 'text' },
    { name: 'travellers', label: 'Travellers', type: 'number', min: 1, required: true },
    { name: 'days', label: 'Number of days', type: 'number', min: 1, required: true },
    { name: 'budget_of_a_person', label: 'Budget per person (₹)', type: 'number', min: 1, required: true },
    { name: 'start_date', label: 'Start date', type: 'date' },
    { name: 'end_date', label: 'End date', type: 'date' },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-2xl mx-auto">

        <Link to="/dashboard" className="text-emerald-400">
          ← Back to dashboard
        </Link>

        <h1 className="text-3xl font-bold mt-6">
          Plan a new trip
        </h1>

        <p className="text-slate-400 mt-2 mb-8">
          Tell us about your next adventure.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5"
        >
          {fields.map(({ label, ...field }) => (
            <div key={field.name}>
              <label htmlFor={field.name}>
                {label}
              </label>

              <input
                id={field.name}
                {...field}
                value={form[field.name]}
                onChange={handleChange}
                className={inputStyle}
              />
            </div>
          ))}

          <div>
            <label htmlFor="transport_preference">
              Transport
            </label>

            <select
              id="transport_preference"
              name="transport_preference"
              value={form.transport_preference}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="car">Car</option>
              <option value="train">Train</option>
              <option value="bus">Bus</option>
              <option value="flight">Flight</option>
            </select>
          </div>

          <div>
            <label htmlFor="preferences">
              Travel preferences
            </label>

            <textarea
              id="preferences"
              name="preferences"
              value={form.preferences}
              onChange={handleChange}
              placeholder="Nature, adventure, food..."
              className={inputStyle}
            />
          </div>

          <div className="bg-slate-800 rounded-lg p-4">
            <p className="text-slate-400">
              Total group budget
            </p>

            <p className="text-2xl text-emerald-400 font-bold">
              ₹{(form.travellers * form.budget_of_a_person).toLocaleString('en-IN')}
            </p>
          </div>

          {error && (
            <p role="alert" className="text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 p-3 rounded-lg font-semibold"
          >
            {loading ? 'Creating trip...' : 'Create trip'}
          </button>

        </form>
      </div>
    </div>
  )
}
