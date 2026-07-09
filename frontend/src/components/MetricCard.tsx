import React from 'react'

export default function MetricCard({label, value, icon}:{label:string,value:string|number,icon:React.ReactNode}){
  return (
    <div className="metric">
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,opacity:0.88}}>
        {icon}
        <span>{label}</span>
      </div>
      <div style={{fontSize:24,fontWeight:700,marginTop:8}}>{value}</div>
    </div>
  )
}
