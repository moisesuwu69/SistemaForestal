import React from 'react'
import { Activity } from 'lucide-react'

export default function AnalogValue({ label, value, max = 4095, unit, sensor }:{label:string,value:number,max?:number,unit:string,sensor:string}){
  const percentage = Math.min(100, value / max * 100)
  return (
    <div style={{background:'#0f1814',padding:16,borderRadius:10,border:'1px solid rgba(60,120,90,0.08)'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12}}>
        <div>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4}}>
            <Activity size={18} color="#ff9b3d" />
            <h3 style={{margin:0,fontSize:16}}>Valor Analógico Bruto</h3>
          </div>
          <div style={{fontSize:13,color:'#9fdab3'}}>{label} — {sensor}</div>
        </div>
        <div style={{fontWeight:700,fontSize:18,color:'#ff9b3d'}}>{value} {unit}</div>
      </div>
      <div style={{height:10,background:'#06110f',borderRadius:999,overflow:'hidden',border:'1px solid rgba(127,211,184,0.12)'}}>
        <div style={{width:`${percentage}%`,height:'100%',background:'linear-gradient(90deg,#ff9b3d,#ffcf7a)',transition:'width 0.4s ease'}} />
      </div>
    </div>
  )
}
