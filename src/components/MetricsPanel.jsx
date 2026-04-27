import './MetricsPanel.css'

function Metric({ label, value, unit, sub, pct, color }) {
  return (
    <div className="metric-card">
      <div className="m-label">{label}</div>
      <div className="m-row">
        <span className="m-val" style={{ color }}>{value}</span>
        <span className="m-unit">{unit}</span>
      </div>
      {sub && <div className="m-sub">{sub}</div>}
      {pct != null && (
        <div className="metric-bar">
          <div className="metric-fill" style={{ width: `${pct}%`, background: color }} />
        </div>
      )}
    </div>
  )
}

const PRECAUTIONS = [
  {
    id:'flood', title:'🌊 INONDATIONS · Rabat-Salé', color:'var(--red2)',
    items:[
      'Évacuer les zones basses et berges immédiatement',
      'Ne pas traverser les oueds en crue à pied ou en voiture',
      'Rejoindre les points de rassemblement désignés',
      'Numéro d’urgence : 15 · 177',
    ]
  },
  {
    id:'seism', title:'🔴 SÉISME · Al Hoceima', color:'var(--yellow)',
    items:[
      'Rester loin des bâtiments endommagés ou fissurés',
      'Se protéger sous table solide ou encadrement de porte',
      'Après secousse : couper le gaz, inspecter les murs',
    ]
  },
  {
    id:'heat', title:'🌡️ CANICULE · Marrakech', color:'var(--orange)',
    items:[
      'Limiter les sorties extérieures entre 12h et 16h',
      'Boire 1.5 L d’eau minimum toutes les heures',
      'Surveiller personnes âgées et enfants en bas âge',
    ]
  },
  {
    id:'wind', title:'🌬️ VENT FORT · Casablanca', color:'var(--cyan)',
    items:[
      'Sécuriser tous objets sur terrasses et balcons',
      'Prudence sur la rocade et autoroutes côtières',
      'Éviter la navigation de plaisance cette nuit',
    ]
  },
]

const EMERGENCY = [
  { num:'15', label:'SAMU', color:'var(--red2)', bg:'rgba(239,68,68,.1)', border:'rgba(239,68,68,.25)' },
  { num:'177', label:'PROTECTION CIVILE', color:'var(--orange)', bg:'rgba(249,115,22,.1)', border:'rgba(249,115,22,.25)' },
  { num:'19', label:'POLICE', color:'var(--blue)', bg:'rgba(59,130,246,.1)', border:'rgba(59,130,246,.25)' },
  { num:'150', label:'GENDARMERIE', color:'var(--green)', bg:'rgba(34,197,94,.1)', border:'rgba(34,197,94,.25)' },
]

export default function MetricsPanel({ weather, seismic }) {
  const temp = weather?.current?.temperature_2m ?? '—'
  const wind = weather?.current?.wind_speed_10m ?? '—'
  const rain = weather?.current?.precipitation ?? '—'
  const mag = seismic?.features?.[0]?.properties?.mag?.toFixed(1) ?? '—'

  const metrics = [
    { label:'Activité sismique 24h', value: seismic?.features?.length ?? 7, unit:'événements', sub:`Max: M${mag} · Al Hoceima`, pct:35, color:'var(--yellow)' },
    { label:'Précipitations — Bouregreg', value: rain !== '—' ? rain : 87, unit:'mm/24h', sub:'Seuil critique 60mm — DÉPASSÉ', pct:87, color:'var(--red)' },
    { label:'Température nationale max', value: temp !== '—' ? temp : 41, unit:'°C', sub:'Marrakech · Errachidia: 39°C', pct:74, color:'var(--orange)' },
    { label:'Vitesse vent max prévue', value: wind !== '—' ? Math.round(wind) : 65, unit:'km/h', sub:'Casablanca · Prévision 22h00', pct:54, color:'var(--cyan)' },
    { label:'Hauteur des vagues', value:'3.2', unit:'m', sub:'Agadir · Essaouira · Tanger', pct:42, color:'var(--blue)' },
    { label:'Humidité relative', value:'67', unit:'%', sub:'Moyenne nationale', pct:67, color:'var(--purple)' },
  ]

  return (
    <aside className="metrics-panel">
      <div className="section-hdr">
        <span className="label">📡 Données Temps Réel</span>
        <span className="pulse-dot" style={{ background:'var(--green)' }} />
      </div>

      {metrics.map(m => <Metric key={m.label} {...m} />)}

      <div className="section-hdr">
        <span className="label">🛡️ Précautions Population</span>
      </div>

      {PRECAUTIONS.map(p => (
        <div key={p.id} className="prec-card">
          <div className="prec-title" style={{ color: p.color }}>{p.title}</div>
          {p.items.map((it, i) => (
            <div key={i} className="prec-item">
              <span className="prec-dot" style={{ background: p.color }} />
              {it}
            </div>
          ))}
        </div>
      ))}

      <div className="section-hdr">
        <span className="label">📞 Numéros d'Urgence</span>
      </div>

      <div className="emergency-grid">
        {EMERGENCY.map(e => (
          <div key={e.num} className="emer-cell" style={{ background: e.bg, border:`1px solid ${e.border}` }}>
            <div className="emer-num" style={{ color: e.color }}>{e.num}</div>
            <div className="emer-lbl">{e.label}</div>
          </div>
        ))}
      </div>
    </aside>
  )
}