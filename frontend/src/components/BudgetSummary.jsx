
import { useEffect, useState } from 'react'
import { getBudgetSummary } from '../api/trips'

export default function BudgetSummary({ tripId }) {
  const [budget, setBudget] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchBudget() {
      try {
        const data = await getBudgetSummary(
          tripId,
          controller.signal
        )

        if (!controller.signal.aborted) {
          setBudget(data)
        }
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to load budget summary.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchBudget()

    return () => controller.abort()
  }, [tripId])

  function formatMoney(amount) {
    return `₹${amount.toLocaleString('en-IN')}`
  }

  if (loading) {
    return <p className="mt-6 text-slate-400">Loading budget...</p>
  }

  if (error) {
    return <p className="mt-6 text-red-400">{error}</p>
  }

  if (!budget) return null

  return (
    <section className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold">
        Budget Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-slate-400">Total budget</p>
          <h3 className="text-2xl font-bold mt-2">
            {formatMoney(budget.total_budget)}
          </h3>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-slate-400">Estimated expenses</p>
          <h3 className="text-2xl font-bold mt-2">
            {formatMoney(budget.estimated_spent)}
          </h3>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-slate-400">Remaining budget</p>
          <h3 className={`text-2xl font-bold mt-2 ${
            budget.remaining_budget < 0
              ? 'text-red-400'
              : 'text-emerald-400'
          }`}>
            {formatMoney(budget.remaining_budget)}
          </h3>
        </div>

      </div>

      <div className="mt-6">

        <div className="flex justify-between mb-2">
          <p>Budget utilization</p>
          <p>
            {budget.budget_utilization_percentage.toFixed(1)}%
          </p>
        </div>

        <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${
              budget.budget_utilization_percentage > 100
                ? 'bg-red-500'
                : 'bg-emerald-500'
            }`}
            style={{
              width: `${Math.min(
                budget.budget_utilization_percentage,
                100
              )}%`,
            }}
          />
        </div>

      </div>

      <h3 className="mt-8 text-xl font-semibold">
        Expenses by category
      </h3>

      <div className="mt-4 space-y-4">

        {Object.entries(budget.category_breakdown)
          .map(([category, amount]) => (
            <div key={category}>

              <div className="flex justify-between mb-2">
                <p className="capitalize">{category}</p>
                <p>{formatMoney(amount)}</p>
              </div>

              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full"
                  style={{
                    width: `${
                      budget.estimated_spent > 0
                        ? (amount / budget.estimated_spent) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>

            </div>
          ))}

      </div>

      <div className="mt-6 border-t border-slate-700 pt-4">
        <p className="text-slate-400">
          Estimated cost per person
        </p>

        <p className="text-xl font-semibold text-emerald-400">
          {formatMoney(budget.estimated_cost_per_person)}
        </p>
      </div>

    </section>
  )
}
