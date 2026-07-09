import React from 'react'
import { Terminal } from 'lucide-react'

export default function SerialMonitor({logs}:{logs:string[]}){
  return (
    <div style={{background:'#08120f',padding:16,borderRadius:10,border:'1px solid rgba(80,160,120,0.08)',minHeight:260}}>
      <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:12}}>
        <Terminal size={18} color="#6ef0a3" />
        <h3 style={{margin:0}}>Monitor Serial</h3>
      </div>
      <div style={{height:200,overflow:'auto',background:'#04110f',borderRadius:8,padding:12,fontFamily:'DM Mono, monospace',fontSize:13,color:'#6ef0a3'}}>
        {logs.length === 0 ? (
          <div style={{opacity:0.66}}>Esperando datos del Arduino... No hay conexión activa.</div>
        ) : (
          logs.map((line,i)=> <div key={i} style={{marginBottom:6}}>{line}</div>)
        )}
      </div>
    </div>
  )
}
