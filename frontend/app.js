const e = React.createElement;
const { useState, useEffect, useRef } = React;

function App(){
  const [logs, setLogs] = useState([]);
  const [latest, setLatest] = useState(null);
  const wsRef = useRef(null);

  useEffect(()=>{
    const ws = new WebSocket('ws://localhost:3000');
    wsRef.current = ws;
    ws.onopen = ()=> console.log('WS open');
    ws.onmessage = (ev)=>{
      try{
        const msg = JSON.parse(ev.data);
        if(msg.type === 'sensor:update'){
          const d = msg.data;
          setLatest(d);
          setLogs(l=>[JSON.stringify(d.payload), ...l].slice(0,200));
        }
      }catch(e){console.error(e)}
    }
    ws.onclose = ()=> console.log('WS closed');
    return ()=> ws.close();
  },[]);

  return e('div',{className:'container'},
    e('h1',null,'Dashboard - Sistema de Alerta Forestal'),
    e('div',{className:'row',style:{marginTop:12}},
      e('div',{className:'card'},
        e('h2',null,'Métricas'),
        e('div',{className:'metrics'},
          e('div',{className:'metric'},
            e('div',null,'Temperatura'),
            e('div', {style:{fontSize:24,fontWeight:700,marginTop:8}}, latest ? latest.payload.t + ' °C' : '--')
          ),
          e('div',{className:'metric'},
            e('div',null,'Humedad'),
            e('div', {style:{fontSize:24,fontWeight:700,marginTop:8}}, latest ? latest.payload.hum + ' %' : '--')
          ),
          e('div',{className:'metric'},
            e('div',null,'Humo'),
            e('div', {style:{fontSize:24,fontWeight:700,marginTop:8}}, latest ? latest.payload.smoke : '--')
          )
        )
      ),
      e('div',{className:'card'},
        e('h2',null,'Monitor Serial / Logs'),
        e('div',{className:'log'}, logs.map((l,i)=> e('div',{key:i,style:{color:'#6ef0a3',fontFamily:'monospace',fontSize:13,marginBottom:6}}, l)))
      )
    )
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(e(App));
