import api from './axios'

export async function getTrips(signal) {
  const response = await api.get('/trips', { signal })
  return response.data
}

export async function createTrip(tripData) {
  const response = await api.post('/trips', tripData)
  return response.data
}

export async function getTrip(tripId, signal) {
  const response = await api.get(`/trips/${tripId}`, {
    signal,
  })

  return response.data
}

export async function generateItinerary(tripId) {
  const response = await api.post(
    `/trips/${tripId}/generate-itinerary`
  )

  return response.data
}


export async function getFullItinerary(tripId, signal) {
  const response = await api.get(
    `/trips/${tripId}/full-itinerary`,
    { signal }
  )

  return response.data
}


export async function getBudgetSummary(tripId, signal) {
  const response = await api.get(
    `/trips/${tripId}/budget-summary`,
    { signal }
  )

  return response.data
}


export async function getRoadEstimates(tripId, signal) {
  const response = await api.get(
    `/trips/${tripId}/road-estimates`,
    { signal }
  )

  return response.data
}

export async function deleteTrip(tripId) {
  const response = await api.delete(`/trips/${tripId}`)
  return response.data
}

export async function updateTrip(tripId, tripData) {
  const response = await api.put(`/trips/${tripId}`, tripData)
  return response.data
}