import React, { useEffect } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const zoneBounds = {
  north: [19.437, -99.134],
  south: [19.428, -99.132],
  east: [19.433, -99.128],
  west: [19.429, -99.137]
}

function getZoneLabel(lat:number, lon:number){
  if(lat >= 19.434 && lon <= -99.131) return 'Sector Norte'
  if(lat < 19.434 && lon <= -99.131) return 'Sector Sur'
  if(lat >= 19.434 && lon > -99.131) return 'Sector Este'
  return 'Sector Oeste'
}

export default function MapZones({ center, gps }: {center?:[number,number], gps?:{lat:number,lon:number}}){
  useEffect(()=>{
    const map = L.map('map', { zoomControl: false }).setView(center || [-2.14989,-79.60316], 15)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map)

    const zones = [
      {name:'Sector Norte', bounds:[[19.434,-99.136],[19.438,-99.130]], color:'#f39c12'},
      {name:'Sector Sur', bounds:[[19.428,-99.136],[19.434,-99.130]], color:'#f0ad4e'},
      {name:'Sector Este', bounds:[[19.434,-99.131],[19.438,-99.126]], color:'#5cb85c'},
      {name:'Sector Oeste', bounds:[[19.428,-99.137],[19.434,-99.131]], color:'#d9534f'}
    ]

    zones.forEach(z=>{
      L.rectangle(z.bounds as any, { color:z.color, weight:1, fillOpacity:0.12 }).addTo(map).bindPopup(z.name)
    })

    if(gps){
      const zone = getZoneLabel(gps.lat, gps.lon)
      L.marker([gps.lat, gps.lon], { title: 'Zona actual' }).addTo(map)
        .bindPopup(`Posición actual<br/>${zone}`)
        .openPopup()
      map.setView([gps.lat, gps.lon], 14)
    }

    return ()=> map.remove()
  },[center, gps])

  return (<div id="map" style={{height:300,borderRadius:8,overflow:'hidden'}}></div>)
}
