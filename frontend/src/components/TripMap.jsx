
import { useEffect, useMemo } from 'react'
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMap,
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'

function FitBounds({ positions }) {
  const map = useMap()

  useEffect(() => {
    if (positions.length === 1) {
      map.setView(positions[0], 14)
    } else if (positions.length > 1) {
      map.fitBounds(positions, {
        padding: [40, 40],
        maxZoom: 14,
      })
    }
  }, [map, positions])

  return null
}

export default function TripMap({ days }) {

  const attractions = useMemo(() => {
    return days.flatMap((day) =>
      day.activities
        .filter((activity) =>
          activity.activity_type === 'attraction' &&
          Number.isFinite(activity.latitude) &&
          Number.isFinite(activity.longitude) &&
          Math.abs(activity.latitude) <= 90 &&
          Math.abs(activity.longitude) <= 180
        )
        .map((activity) => ({
          ...activity,
          dayNumber: day.day_number,
        }))
    )
  }, [days])

  const positions = useMemo(() => {
    return attractions.map((activity) => [
      activity.latitude,
      activity.longitude,
    ])
  }, [attractions])

  if (attractions.length === 0) {
    return (
      <section className="mt-8 bg-slate-900 rounded-xl p-6">
        <h2 className="text-2xl font-bold">
          Attraction Map
        </h2>

        <p className="mt-2 text-slate-400">
          No mapped attractions available.
        </p>
      </section>
    )
  }

  return (
    <section className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold">
        Attraction Map
      </h2>

      <p className="text-slate-400 mt-2 mb-5">
        Explore {attractions.length} mapped attractions.
      </p>

      <div className="rounded-xl overflow-hidden">

        <MapContainer
          center={positions[0]}
          zoom={12}
          scrollWheelZoom={false}
          style={{
            height: '400px',
            width: '100%',
          }}
        >

          <TileLayer
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
          />

          <FitBounds positions={positions} />

          {attractions.map((activity, index) => (
            <CircleMarker
              key={activity.id || index}
              center={[
                activity.latitude,
                activity.longitude,
              ]}
              radius={9}
              pathOptions={{
                color: '#047857',
                fillColor: '#10b981',
                fillOpacity: 0.9,
              }}
            >
              <Popup>
                <div>
                  <strong>{activity.title}</strong>

                  <p>{activity.location}</p>

                  <p>Day {activity.dayNumber}</p>

                  <p>
                    Estimated cost: ₹{activity.estimated_cost}
                  </p>
                </div>
              </Popup>
            </CircleMarker>
          ))}

        </MapContainer>

      </div>

    </section>
  )
}
