import './StatusBar.css'

export default function StatusBar({ seismic }) {
  const count = seismic?.features?.length ?? 0

  return (
    <footer className="status-bar">
      <span className="sb-item">
        <span className="status-dot" style={{ background:'var(--green)' }} />
        SYSTÈME OPÉRATIONNEL
      </span>
      <span className="sb-sep" />
      <span className="sb-item">
        <span className="status-dot" style={{ background:'var(--cyan)' }} />
        CAPTEURS MÉTÉO: 247/247
      </span>
      <span className="sb-sep" />
      <span className="sb-item">
        <span className="status-dot" style={{ background:'var(--yellow)' }} />
        SISMOGRAPHES ACTIFS: 38/38
      </span>
      <span className="sb-sep" />
      <span className="sb-item">
        SÉISMES 24H: {count} événements
      </span>
      <span className="sb-sep" />
      <span className="sb-item">
        SOURCE: Open-Meteo · USGS · DMN Maroc
      </span>
      <span style={{ marginLeft:'auto' }} className="sb-item">
        v2.4.1 — DGPC © {new Date().getFullYear()}
      </span>
    </footer>
  )
}