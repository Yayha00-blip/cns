import './AlertPanel.css'

const ALERTS = [
  { id:'flood',  level:'critical', icon:'🌊', type:'INONDATION',   loc:'Rabat-Salé-Kénitra',   val:'ROUGE',   unit:'',      time:'Il y a 12 min · Critique' },
  { id:'wind',   level:'warning',  icon:'🌬️', type:'VENT FORT',    loc:'Grand Casablanca',      val:'65',      unit:'km/h',  time:'Prévision 22h00' },
  { id:'heat',   level:'warning',  icon:'🌡️', type:'CANICULE',     loc:'Marrakech-Safi',        val:'41',      unit:'°C',    time:'Demain 14h00' },
  { id:'seism',  level:'watch',    icon:'🔴', type:'SÉISME',       loc:'Al Hoceima',             val:'M 2.4',   unit:'',      time:'14:23 UTC · Prof. 8km' },
  { id:'fog',    level:'info',     icon:'☁️', type:'BROUILLARD',   loc:'Fès-Meknès',             val:'200',     unit:'m vis.', time:'Ce matin' },
  { id:'swell',  level:'info',     icon:'🌊', type:'HOULE',        loc:'Côte Atlantique',        val:'3.2',     unit:'m',     time:'Agadir · Essaouira' },
]

const STATS = [
  { val: 4,  label: 'CRITIQUES', color: '--red2',   bg: 'rgba(239,68,68,.1)',   border: 'rgba(239,68,68,.2)' },
  { val: 11, label: 'EN VEILLE', color: '--orange',  bg: 'rgba(249,115,22,.1)', border: 'rgba(249,115,22,.2)' },
  { val: 10, label: 'RÉSOLUES',  color: '--green',   bg: 'rgba(34,197,94,.1)',  border: 'rgba(34,197,94,.2)' },
  { val: 16, label: 'RÉGIONS',   color: '--cyan',    bg: 'rgba(6,182,212,.1)',  border: 'rgba(6,182,212,.2)' },
]

export default function AlertPanel({ onSelect, selected }) {
  return (
    <aside className="alert-panel">
      <div className="section-hdr">
        <span className="label">⚡ Alertes Actives</span>
      </div>

      <div className="alert-list">
        {ALERTS.map(a => (
          <div
            key={a.id}
            className={`alert-item ${a.level} ${a.id === 'flood' ? 'flash' : ''} ${selected === a.id ? 'selected' : ''}`}
            onClick={() => onSelect(a.id === selected ? null : a.id)}
          >
            <div className="alert-row">
              <span className={`alert-type ${a.level}`}>{a.icon} {a.type}</span>
            </div>
            <div className="alert-loc">{a.loc}</div>
            <div className="alert-val" data-level={a.level}>
              {a.val}<span className="alert-unit">{a.unit}</span>
            </div>
            <div className="alert-time">{a.time}</div>
          </div>
        ))}
      </div>

      <div className="section-hdr" style={{ marginTop: 'auto' }}>
        <span className="label">📊 Bilan journalier</span>
      </div>
      <div className="stats-grid">
        {STATS.map(s => (
          <div key={s.label} className="stat-cell" style={{ background: s.bg, border: `1px solid ${s.border}` }}>
            <div className="stat-val" style={{ color: `var(${s.color})` }}>{s.val}</div>
            <div className="stat-lbl">{s.label}</div>
          </div>
        ))}
      </div>
    </aside>
  )
}