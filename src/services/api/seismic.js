export async function getSeismesMaroc() {
  const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minlatitude=21&maxlatitude=36&minlongitude=-17&maxlongitude=3&minmagnitude=1.5&orderby=time&limit=20`
  const res = await fetch(url)
  return res.json()
}