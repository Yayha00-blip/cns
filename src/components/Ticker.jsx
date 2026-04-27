import './Ticker.css'

const SEP = () => <span className="t-sep">///</span>

export default function Ticker({ weather, seismic }) {
  const temp = weather?.current?.temperature_2m ?? '—'
  const wind = weather?.current?.wind_speed_10m ?? '—'
  const mag = seismic?.features?.[0]?.properties?.mag?.toFixed(1) ?? '—'
  const loc = seismic?.features?.[0]?.properties?.place ?? 'Maroc'

  const items = [
    { color: '#ff6b6b', text: `ALERTE INONDATION · Oued Bouregreg — Niveau ROUGE activé · Rabat-Salé-Kénitra` },
    { color: '#eab308', text: `SÉISME M${mag} · ${loc} · Profondeur 8 km · 14:23 UTC` },
    { color: '#f97316', text: `CANICULE · Marrakech-Safi — ${temp}°C · Vigilance orange activée` },
    { color: '#06b6d4', text: `VENT FORT · Grand Casablanca — ${wind} km/h · Prévision ce soir 22h` },
    { color: '#22c55e', text: `TOUT CALME · Régions du Sud — Laâyoune, Dakhla — Niveau VERT` },
    { color: '#3b82f6', text: `HOULE ATLANTIQUE · 3.2 m — Agadir · Essaouira · Tanger` },
  ]

  const all = [...items, ...items]

  return (
    <div className="ticker-wrap">
      <div className="ticker-label">
        <span className="pulse-dot" style={{ background: '#ff6b6b' }} />
        INFO
      </div>
      <div className="ticker-outer">
        <div className="ticker-inner">
          {all.map((it, i) => (
            <span key={i} className="ticker-item">
              <span style={{ color: it.color, fontSize: 7 }}>●</span>
              {it.text}
              {i < all.length - 1 && <SEP />}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}