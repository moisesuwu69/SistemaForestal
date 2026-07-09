let lastState = {}

const DEFAULTS = {
  temperature: { max: 55 },
  smoke: { max: 500 },
  co2: { max: 2000 }
}

function evaluate(payload){
  const alerts = []
  const t = parseFloat(payload.t)
  const smoke = parseInt(payload.smoke)
  const co2 = parseInt(payload.co2)

  if(!isNaN(t) && t > (DEFAULTS.temperature.max)){
    alerts.push({ level: 'ALTO', reason: 'Temperatura alta', value: t })
  }
  if(!isNaN(smoke) && smoke > (DEFAULTS.smoke.max)){
    alerts.push({ level: 'CRÍTICO', reason: 'Índice de humo alto', value: smoke })
  }
  if(!isNaN(co2) && co2 > (DEFAULTS.co2.max)){
    alerts.push({ level: 'MEDIO', reason: 'CO2 elevado', value: co2 })
  }

  return alerts
}

module.exports = { evaluate }
