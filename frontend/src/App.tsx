import React, { useEffect, useState } from 'react'
import { Wifi, ShieldCheck, Clock3, MapPin, Thermometer, Droplet, Flame, CloudLightning } from 'lucide-react'
import useWS from './hooks/useWebSocket'
import MetricCard from './components/MetricCard'
import AlertsPanel from './components/AlertsPanel'
import MapZones from './components/MapZones'
import EmergencyControls from './components/EmergencyControls'
import Toast from './components/Toast'
import AnalogValue from './components/AnalogValue'
import HistoryChart from './components/HistoryChart'
import SerialMonitor from './components/SerialMonitor'

export default function App(){
  const { latest, logs, alerts, acks } = useWS('ws://localhost:3000')
  const [now, setNow] = useState(() => new Date().toLocaleTimeString('es-EC', {hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'America/Guayaquil'}))
  const gps = latest?.payload?.gps
  const zoneLabel = gps ? `${gps.lat.toFixed(5)}, ${gps.lon.toFixed(5)}` : 'Sin ubicación'

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date().toLocaleTimeString('es-EC', {hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'America/Guayaquil'}))
    }, 1000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="container">
      <Toast ack={acks && acks.length ? acks[0] : null} />
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4}}>
            <Flame size={20} color="#ff7b00" />
            <h1 style={{margin:0}}>Firewatch · Zona SN-07</h1>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:12,fontSize:13,color:'#9fdab3'}}>
            <span>Sistema de control de incendios forestales</span>
            <span style={{display:'flex',alignItems:'center',gap:4}}><Wifi size={12} /> ARDUINO ONLINE</span>
          </div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <div style={{padding:'8px 12px',border:'1px solid #184f33',borderRadius:999,background:'#072211',color:'#6ef0a3',display:'flex',alignItems:'center',gap:6}}>
            <ShieldCheck size={14} /> SISTEMA NORMAL
          </div>
          <div style={{padding:'8px 12px',border:'1px solid #184f33',borderRadius:999,background:'#072211',color:'#6ef0a3',display:'flex',alignItems:'center',gap:6}}>
            <Clock3 size={14} /> {now}
          </div>
        </div>
      </div>
      <div style={{display:'flex',gap:16,marginTop:16}}>
        <div style={{flex:1}}>
          <div className="card">
            <h2>Métricas</h2>
            <div className="metrics">
              <MetricCard label="Temperatura" value={latest?.payload.t ? `${latest.payload.t} °C` : '--'} icon={<Thermometer size={16} color="#6ef0a3" />} />
              <MetricCard label="Humedad" value={latest?.payload.hum ? `${latest.payload.hum} %` : '--'} icon={<Droplet size={16} color="#63d9ff" />} />
              <MetricCard label="Humo" value={latest?.payload.smoke ?? '--'} icon={<CloudLightning size={16} color="#ff9b3d" />} />
            </div>
          </div>
          <div style={{height:16}} />
          <AnalogValue label="CO2 bruto" value={latest?.payload?.co2 ?? 0} unit="ppm" sensor="MQ-135" />
          <div style={{height:16}} />
          <div className="card">
            <h3>Historial de Zona</h3>
            <HistoryChart />
          </div>
          <div style={{height:16}} />
          <SerialMonitor logs={logs} />
        </div>
        <div style={{width:360}}>
          <AlertsPanel alerts={alerts} />
          {acks && acks.length > 0 && (
            <div style={{marginTop:8,padding:8,background:'#08120f',borderRadius:8,border:'1px solid rgba(120,200,150,0.06)'}}>
              <div style={{fontSize:12,color:'#9fdab3'}}>Último ACK</div>
              <div style={{fontWeight:700}}>{acks[0].action} — {acks[0].device}</div>
            </div>
          )}
          <div style={{height:12}} />
          <div className="card">
            <h3>Zonas de Monitoreo</h3>
            <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:10,fontSize:13,color:'#9fdab3'}}>
              <MapPin size={14} /> <span>Ubicación actual: {zoneLabel}</span>
            </div>
            <MapZones gps={gps} />
          </div>
          <div style={{height:12}} />
          <div className="card">
            <EmergencyControls />
          </div>
        </div>
      </div>
    </div>
  )
}
