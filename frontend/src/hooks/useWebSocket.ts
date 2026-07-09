import { useEffect, useState } from 'react'

type SensorData = {
  topic: string,
  payload: any,
  ts: number
}

export default function useWS(url: string){
  const [latest, setLatest] = useState<SensorData | null>(null)
  const [logs, setLogs] = useState<string[]>([])
  const [alerts, setAlerts] = useState<any[]>([])
  const [acks, setAcks] = useState<any[]>([])

  useEffect(()=>{
    const ws = new WebSocket(url)
    ws.onopen = ()=> console.log('ws open')
    ws.onmessage = (ev)=>{
      try{
        const msg = JSON.parse(ev.data)
        if(msg.type === 'sensor:update'){
          const d: SensorData = msg.data
          setLatest(d)
          setLogs(l=>[JSON.stringify(d.payload), ...l].slice(0,200))
        }
        if(msg.type === 'alert'){
          // data: { device, alerts: [] }
          setAlerts(a => [msg.data, ...a].slice(0,50))
          setLogs(l=>[`ALERTA: ${JSON.stringify(msg.data)}`, ...l].slice(0,200))
        }
        if(msg.type === 'command:ack'){
          setAcks(a=>[msg.data, ...a].slice(0,50))
          setLogs(l=>[`ACK: ${JSON.stringify(msg.data)}`, ...l].slice(0,200))
        }
      }catch(e){console.error(e)}
    }
    ws.onclose = ()=> console.log('ws closed')
    return ()=> ws.close()
  },[url])

  return { latest, logs, alerts, acks }
}
