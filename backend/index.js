
require('dotenv').config();
const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const mqtt = require('mqtt');
const cors = require('cors');

const influx = require('./influx')
const alertEngine = require('./alertEngine')

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(cors())
app.use(express.json())

const MQTT_URL = process.env.MQTT_URL || 'mqtt://localhost:1883';
const MQTT_TOPIC = 'sensors/#';

function normalizePayload(payload){
  if(!payload || typeof payload !== 'object') return payload
  const normalized = {...payload}
  if(typeof normalized.gps === 'string'){
    const [lat, lon] = normalized.gps.split(',').map(v => v.trim())
    normalized.gps = { lat: parseFloat(lat), lon: parseFloat(lon) }
  }
  if(normalized.gps && typeof normalized.gps === 'object'){
    normalized.gps = {
      lat: parseFloat(normalized.gps.lat),
      lon: parseFloat(normalized.gps.lon)
    }
  }
  return normalized
}

// MQTT client
const client = mqtt.connect(MQTT_URL);
client.on('connect', () => {
  console.log('Connected to MQTT broker', MQTT_URL);
  client.subscribe(MQTT_TOPIC, (err) => {
    if (err) console.error('Subscribe error', err);
    else console.log('Subscribed to', MQTT_TOPIC);
  });
});

client.on('message', (topic, message) => {
  try {
    const rawPayload = JSON.parse(message.toString());
    const payload = normalizePayload(rawPayload)
    const data = { topic, payload, ts: Date.now() };
    // write to InfluxDB
    influx.writeSensor(payload)
    // evaluate alerts
    const alerts = alertEngine.evaluate(payload)
    if(alerts && alerts.length){
      const aMsg = JSON.stringify({ type: 'alert', data: { device: payload.device, alerts } })
      wss.clients.forEach((c) => { if (c.readyState === WebSocket.OPEN) c.send(aMsg) })
    }
    // Broadcast to all WS clients
    const str = JSON.stringify({ type: 'sensor:update', data });
    wss.clients.forEach((c) => {
      if (c.readyState === WebSocket.OPEN) c.send(str);
    });
    console.log('MQTT -> WS', topic, payload);
  } catch (e) {
    console.error('Invalid message', e.message);
  }
});

// WebSocket connection
wss.on('connection', (ws) => {
  console.log('WS client connected');
  ws.send(JSON.stringify({ type: 'info', data: 'connected to gateway' }));
});

app.get('/health', (req, res) => res.json({ ok: true }));

// Endpoint para controles (publica comandos a MQTT)
app.post('/api/control', (req, res) => {
  const { device = 'esp-sensor-1', action, params } = req.body || {}
  if (!action) return res.status(400).json({ error: 'action required' })
  const topic = `commands/${device}`
  const payload = JSON.stringify({ action, params: params || {}, ts: Date.now() })
  client.publish(topic, payload, (err) => {
    if (err) return res.status(500).json({ error: 'publish failed' })
    const msg = JSON.stringify({ type: 'command:ack', data: { device, action } })
    wss.clients.forEach((c) => { if (c.readyState === WebSocket.OPEN) c.send(msg) })
    return res.json({ ok: true })
  })
})

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('HTTP/WebSocket server listening on port', PORT);
});
