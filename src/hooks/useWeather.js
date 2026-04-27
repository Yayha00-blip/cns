import { useEffect, useState } from 'react'

const BASE = 'https://api.open-meteo.com/v1/forecast'

const CITIES = [
  { name:'Rabat', lat:34.02, lng:-6.84 },
  { name:'Casablanca', lat:33.57, lng:-7.59 },
  { name:'Marrakech', lat:31.63, lng:-8.00 },
  { name:'Fès', lat:33.99, lng:-5.00 },
  { name:'Agadir', lat:30.42, lng:-9.60 },
  { name:'Oujda', lat:34.68, lng:-1.91 },
]

export function useWeather(city = CITIES[0]) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchWeather() {
      try {
        const url =
          `${BASE}?latitude=${city.lat}&longitude=${city.lng}` +
          `&current=temperature_2m,wind_speed_10m,precipitation,weather_code,relative_humidity_2m` +
          `&hourly=temperature_2m,wind_speed_10m&timezone=Africa%2FCasablanca&forecast_days=2`

        const res = await fetch(url)
        const json = await res.json()
        setData(json)
      } catch (e) {
        setError(e?.message ?? 'Erreur météo')
        setData({
          current: {
            temperature_2m: 38,
            wind_speed_10m: 52,
            precipitation: 87,
            relative_humidity_2m: 65,
            weather_code: 3,
          }
        })
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
    const id = setInterval(fetchWeather, 5 * 60 * 1000)
    return () => clearInterval(id)
  }, [city.lat, city.lng])

  return { data, loading, error, ...(data || {}) }
}