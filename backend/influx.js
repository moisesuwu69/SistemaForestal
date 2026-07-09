const { InfluxDB, Point } = require('@influxdata/influxdb-client')

const url = process.env.INFLUX_URL || 'http://localhost:8086'
const token = process.env.INFLUX_TOKEN || 'sf-token-000'
const org = process.env.INFLUX_ORG || 'sf_org'
const bucket = process.env.INFLUX_BUCKET || 'sensors'

const client = new InfluxDB({ url, token })
const writeApi = client.getWriteApi(org, bucket)
writeApi.useDefaultTags({ host: 'gateway' })

function writeSensor(payload){
  try{
    const p = new Point('sensor_reading')
      .tag('device', payload.device || 'unknown')
      .floatField('temperature', parseFloat(payload.t))
      .floatField('humidity', parseFloat(payload.hum))
      .intField('smoke', parseInt(payload.smoke))
      .intField('co2', parseInt(payload.co2))
      .floatField('wind', parseFloat(payload.wind))
      .timestamp(new Date(payload.ts || Date.now()))
    if(payload.gps){
      p.tag('lat', String(payload.gps.lat))
      p.tag('lon', String(payload.gps.lon))
    }
    writeApi.writePoint(p)
    // flush is handled periodically; don't await here for performance
  }catch(e){
    console.error('Influx write error', e.message)
  }
}

module.exports = { writeSensor }
