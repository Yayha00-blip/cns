export async function getWeatherMaroc(lat = 31.79, lon = -7.09) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,precipitation&hourly=temperature_2m&timezone=Africa%2FCasablanca`
  const res = await fetch(url)
  return res.json()
}