import React from 'react'
import { AlertTriangle, ShieldAlert } from 'lucide-react'

export default function AlertsPanel({alerts}:{alerts:any[]}){
  return (
    <div style={{width:320}}>
      <div style={{background:'#0f1814',padding:12,borderRadius:8,border:'1px solid rgba(243,156,18,0.35)'}}>
        <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:12}}>
          <AlertTriangle size={18} color="#f39c12" />
          <h3 style={{margin:0}}>Alertas Activas</h3>
        </div>
        {(!alerts || alerts.length === 0) && <div style={{color:'#6ef0a3'}}>Todos los parámetros dentro de límites seguros</div>}
        {alerts && alerts.map((entry,ei)=> (
          <div key={ei} style={{marginTop:8,padding:10,background:'#08120f',borderRadius:6,border:'1px solid rgba(243,156,18,0.18)'}}>
            <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:6,fontWeight:700}}>
              <ShieldAlert size={14} color="#6ef0a3" />
              {entry.device}
            </div>
            {entry.alerts.map((a:any, i:number)=> (
              <div key={i} style={{padding:8,background:'#07110f',borderLeft:'4px solid #f39c12',borderRadius:4,marginTop:6}}>
                <div style={{fontWeight:700}}>{a.reason}</div>
                <div style={{fontSize:12,opacity:0.9}}>Nivel: {a.level} — Valor: {a.value}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
