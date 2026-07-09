import React from 'react'

export default function LogPanel({logs}:{logs:string[]}){
  return (
    <div className="log" style={{height:300,overflow:'auto'}}>
      {logs.map((l,i)=> (
        <div key={i} style={{color:'#6ef0a3',fontFamily:'monospace',fontSize:13,marginBottom:6}}>{l}</div>
      ))}
    </div>
  )
}
