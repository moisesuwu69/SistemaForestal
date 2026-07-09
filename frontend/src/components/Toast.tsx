import React, { useEffect, useState } from 'react'

export default function Toast({ ack }:{ ack:any | null }){
  const [visible, setVisible] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(()=>{
    if(ack){
      const text = `ACK: ${ack.action} → ${ack.device}`
      setMsg(text)
      setVisible(true)
      const id = setTimeout(()=> setVisible(false), 3500)
      return ()=> clearTimeout(id)
    }
  },[ack])

  if(!visible) return null
  return (
    <div style={{position:'fixed',right:20,top:20,background:'rgba(5,40,30,0.95)',color:'#bff1d6',padding:'10px 14px',borderRadius:8,boxShadow:'0 6px 18px rgba(0,0,0,0.6)'}}>
      <div style={{fontWeight:700}}>{msg}</div>
      <div style={{fontSize:12,opacity:0.9}}>Comando recibido y confirmado por gateway</div>
    </div>
  )
}
