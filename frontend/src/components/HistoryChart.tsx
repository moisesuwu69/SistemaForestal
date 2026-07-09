import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
  Title
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler, Title)

const labels = ['23:25', '23:26', '23:27', '23:28', '23:29', '23:30']
const data = {
  labels,
  datasets: [
    {
      label: 'Temp',
      data: [0, 0, 0, 0, 0, 0],
      borderColor: '#ff9500',
      backgroundColor: 'rgba(255,149,0,0.2)',
      fill: true,
      tension: 0.35,
      pointRadius: 0
    }
  ]
}

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      enabled: false
    }
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: '#7fd3b8' }
    },
    y: {
      min: 0,
      max: 80,
      grid: { color: 'rgba(127,211,184,0.12)' },
      ticks: { color: '#7fd3b8' }
    }
  }
}

export default function HistoryChart(){
  return (
    <div style={{height:320}}>
      <Line options={options} data={data} />
    </div>
  )
}
