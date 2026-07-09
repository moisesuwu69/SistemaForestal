const mqtt = require('mqtt');
const client = mqtt.connect(process.env.MQTT_URL || 'mqtt://localhost:1883');

client.on('connect', () => {
  console.log('Simulator connected to MQTT');
  // subscribe to command topics so the simulator can log and respond
  client.subscribe('commands/#', (err) => {
    if(!err) console.log('Simulator subscribed to commands/#')
  })
  setInterval(() => {
    const payload = {
      t: (20 + Math.random() * 20).toFixed(1),
      hum: (20 + Math.random() * 60).toFixed(1),
      smoke: Math.floor(200 + Math.random() * 200),
      co2: Math.floor(350 + Math.random() * 2000),
      wind: (5 + Math.random() * 30).toFixed(1),
      gps: {
        lat: -2.14989 + (Math.random() - 0.5) * 0.003,
        lon: -79.60316 + (Math.random() - 0.5) * 0.003
      },
      device: 'esp-sensor-1',
      ts: Date.now()
    };
    const topic = 'sensors/field1';
    client.publish(topic, JSON.stringify(payload));
    console.log('Published', topic, payload);
  }, 2000);
});

client.on('message', (topic, message) => {
  try{
    const cmd = JSON.parse(message.toString())
    console.log('Simulator received command', topic, cmd)
    // simulate device response: publish status
    const statusTopic = 'devices/esp-sensor-1/status'
    const status = { ack: true, action: cmd.action, ts: Date.now() }
    client.publish(statusTopic, JSON.stringify(status))
  }catch(e){ console.error('Sim parse cmd', e.message) }
});
