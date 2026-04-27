import { useState } from 'react'
import Header from './components/Header'
import Ticker from './components/Ticker'
import AlertPanel from './components/AlertPanel'
import MapPanel from './components/MapPanel'
import MetricsPanel from './components/MetricsPanel'
import StatusBar from './components/StatusBar'
import { useWeather } from './hooks/useWeather'
import { useSeismic } from './hooks/useSeismic'
import './styles/global.css'

export default function App() {
  const weather = useWeather()
  const seismic = useSeismic()
  const [activeLayer, setActiveLayer] = useState('TOUS')
  const [selectedAlert, setSelectedAlert] = useState(null)

  return (
    <div className="app">
      <Header />
      <Ticker weather={weather} seismic={seismic} />
      <div className="main-grid">
        <AlertPanel
          weather={weather}
          seismic={seismic}
          onSelect={setSelectedAlert}
          selected={selectedAlert}
        />
        <MapPanel
          activeLayer={activeLayer}
          setActiveLayer={setActiveLayer}
          weather={weather}
          seismic={seismic}
          selectedAlert={selectedAlert}
        />
        <MetricsPanel weather={weather} seismic={seismic} />
      </div>
      <StatusBar weather={weather} seismic={seismic} />
    </div>
  )
}