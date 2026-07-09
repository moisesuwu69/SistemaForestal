import React, { useState } from 'react'
import { Bell, ShieldAlert, AlertTriangle } from 'lucide-react'

export default function EmergencyControls(){
  const [busy, setBusy] = useState(false)
  const send = async(action:string)=>{
    setBusy(true)
    try{
      const res = await fetch('http://localhost:3000/api/control', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ device: 'esp-sensor-1', action })
      })
      const j = await res.json()
      if(!j.ok) alert('Error: '+(j.error||'unknown'))
      else alert('Acción enviada: '+action)
    }catch(e){
      alert('Fallo de red: '+e.message)
    }finally{setBusy(false)}
  }

  return (
    <div style={{marginTop:12}}>
      <h3>Controles de Emergencia</h3>
      <div style={{display:'flex',flexDirection:'column',gap:8}}>
        <button onClick={()=>send('activate_alarm')} disabled={busy} style={{display:'flex',alignItems:'center',gap:8,padding:12,background:'#2a2a2a',color:'#ffd699',border:'1px solid #7a4'}}>
          <Bell size={16} /> Activar Alarma
        </button>
        <button onClick={()=>send('dispatch_brigade')} disabled={busy} style={{display:'flex',alignItems:'center',gap:8,padding:12,background:'#1b2a2b',color:'#7fd3ff',border:'1px solid #0b6'}}>
          <ShieldAlert size={16} /> Despachar Brigada
        </button>
        <button onClick={()=>send('evacuate')} disabled={busy} style={{display:'flex',alignItems:'center',gap:8,padding:12,background:'#3a1a1a',color:'#ff8b8b',border:'1px solid #c33'}}>
          <AlertTriangle size={16} /> EMERGENCIA TOTAL
        </button>
      </div>
    </div>
  )
}
