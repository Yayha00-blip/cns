import { useEffect, useRef, useState } from 'react'
import './MapPanel.css'

const L = window.L
const LAYERS = ['TOUS', 'INONDATIONS', 'SÉISMES', 'MÉTÉO', 'HOULE']

const MARKERS = [
  { id:'flood', lat:34.02, lng:-6.84, level:'critical', color:'#3b82f6', label:'🌊 ROUGE', detail:'Rabat-Salé — Inondation critique\nNiveau: ROUGE\nPrécipitations: 87mm/24h\n⚠️ Évacuation en cours' },
  { id:'seism', lat:35.15, lng:-3.93, level:'watch', color:'#ef4444', label:'M2.4', detail:'Al Hoceima — Séisme M2.4\nProfondeur: 8 km\nHeure: 14:23 UTC\n✅ Pas de dégâts signalés' },
  { id:'heat', lat:31.63, lng:-8.00, level:'warning', color:'#f97316', label:'41°C', detail:'Marrakech — Canicule\nTempérature max: 41°C\nSeuil alerte: 38°C\n⚠️ Vigilance orange' },
  { id:'wind', lat:33.57, lng:-7.59, level:'warning', color:'#eab308', label:'65km/h', detail:'Casablanca — Vent fort\nVitesse: 65 km/h prévus\nHeure: 22h00\n🌊 Houle associée 3m' },
  { id:'fog', lat:33.99, lng:-5.00, level:'info', color:'#3b82f6', label:'200m', detail:'Fès-Meknès — Brouillard\nVisibilité: 200m\nPériode: Matin\n✅ Levée prévue 10h' },
]

function createMarkerIcon(color, label, pulse) {
  return L.divIcon({
    className: '',
    html: `
      <div style="position:relative;display:flex;flex-direction:column;align-items:center">
        ${pulse ? `<div style="position:absolute;width:36px;height:36px;border-radius:50%;border:2px solid ${color};animation:markerPulse 2s infinite;top:-6px;left:-6px;opacity:.6"></div>` : ''}
        <div style="
          width:24px;height:24px;border-radius:50%;
          background:${color}22;border:2px solid ${color};
          display:flex;align-items:center;justify-content:center;
          box-shadow:0 0 12px ${color}66;
        "><div style="width:8px;height:8px;border-radius:50%;background:${color}"></div></div>
        <div style="
          background:rgba(10,14,26,.95);border:1px solid ${color}66;
          color:${color};font-family:Rajdhani,sans-serif;
          font-size:10px;font-weight:700;letter-spacing:1px;
          padding:1px 6px;border-radius:3px;margin-top:3px;white-space:nowrap;
        ">${label}</div>
      </div>`,
    iconSize: [80, 50],
    iconAnchor: [40, 12],
  })
}

export default function MapPanel({ activeLayer, setActiveLayer, selectedAlert }) {
  const mapRef = useRef(null)
  const mapInst = useRef(null)
  const [popup, setPopup] = useState(null)
  const [coords, setCoords] = useState('31.7917°N  7.0926°O')

  useEffect(() => {
    if (mapInst.current || !L) return

    const map = L.map(mapRef.current, {
      center: [31.79, -7.09],
      zoom: 5,
      zoomControl: false,
      attributionControl: false,
    })

    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      { subdomains: 'abcd', maxZoom: 18 }
    ).addTo(map)

    L.control.zoom({ position: 'bottomright' }).addTo(map)
    L.control.attribution({ position: 'bottomleft', prefix: '© CartoDB · OpenStreetMap' }).addTo(map)

    const bounds = [[21, -17], [36, 0]]
    L.rectangle(bounds, {
      color: '#1e3a5f', weight: 1, fill: false, dashArray: '4 4', opacity: 0.4
    }).addTo(map)

    L.polyline(
      [[35.2,-6.0],[35.1,-4.5],[35.0,-3.5],[35.2,-2.5]],
      { color:'#ef444466', weight:1.5, dashArray:'6 4' }
    )
      .bindTooltip('Zone sismique active — Ceinture du Rif', { className:'map-tooltip' })
      .addTo(map)

    MARKERS.forEach(m => {
      const icon = createMarkerIcon(m.color, m.label, m.level === 'critical' || m.level === 'watch')
      L.marker([m.lat, m.lng], { icon })
        .addTo(map)
        .on('click', () => setPopup(m))
    })

    map.on('mousemove', e => {
      const { lat, lng } = e.latlng
      const la = lat.toFixed(4)
      const ln = Math.abs(lng).toFixed(4)
      setCoords(`${la}°N  ${ln}°${lng < 0 ? 'O' : 'E'}`)
    })

    mapInst.current = map

    return () => {
      map.remove()
      mapInst.current = null
    }
  }, [])

  useEffect(() => {
    if (!mapInst.current || !selectedAlert) return
    const m = MARKERS.find(item => item.id === selectedAlert)
    if (m) {
      mapInst.current.flyTo([m.lat, m.lng], 8, { duration: 1.2 })
      setPopup(m)
    }
  }, [selectedAlert])

  return (
    <section className="map-panel">
      <div className="layer-btns">
        {LAYERS.map(l => (
          <button
            key={l}
            className={`layer-btn ${activeLayer === l ? 'active' : ''}`}
            onClick={() => setActiveLayer(l)}
          >
            {l}
          </button>
        ))}
      </div>

      <div ref={mapRef} className="map-container" />

      {popup && (
        <div className="map-popup fade-in">
          <button className="popup-close" onClick={() => setPopup(null)}>✕</button>
          <div className="popup-title" style={{ color: MARKERS.find(m => m.id === popup.id)?.color }}>
            {popup.label}
          </div>
          <div className="popup-body">
            {popup.detail.split('\n').map((line, i) => (
              <div key={i} style={{ marginBottom: 3 }}>{line}</div>
            ))}
          </div>
        </div>
      )}

      <div className="legend">
        <div className="label" style={{ marginBottom: 6 }}>Légende</div>
        {[
          { color:'#3b82f6', label:'Inondation' },
          { color:'#ef4444', label:'Séisme' },
          { color:'#f97316', label:'Chaleur' },
          { color:'#eab308', label:'Vent fort' },
          { color:'#444466', label:'Faille sismique', dash:true },
        ].map(it => (
          <div key={it.label} className="legend-item">
            {it.dash
              ? <div style={{ width:16,height:1,borderTop:'1.5px dashed '+it.color }} />
              : <div className="legend-dot" style={{ background:it.color, boxShadow:`0 0 5px ${it.color}` }} />
            }
            <span>{it.label}</span>
          </div>
        ))}
      </div>

      <div className="coords">{coords}</div>
    </section>
  )
}