import React from 'react'
import { ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

// Componente customizado para renderizar um candlestick
const Candlestick = (props) => {
  const { payload, x, y, width, height } = props
  
  if (!payload) return null
  
  const { open, close, high, low } = payload
  const isGreen = close > open
  const bodyHeight = Math.abs(close - open)
  const bodyY = Math.min(open, close)
  
  // Calcular posições relativas
  const centerX = x + width / 2
  const wickTop = high
  const wickBottom = low
  const bodyTop = Math.max(open, close)
  const bodyBottom = Math.min(open, close)
  
  // Escala para converter preços em pixels
  const priceRange = high - low
  const pixelPerPrice = height / priceRange
  
  const wickTopY = y + (high - wickTop) * pixelPerPrice
  const wickBottomY = y + (high - wickBottom) * pixelPerPrice
  const bodyTopY = y + (high - bodyTop) * pixelPerPrice
  const bodyBottomY = y + (high - bodyBottom) * pixelPerPrice
  
  return (
    <g>
      {/* Pavio superior */}
      <line
        x1={centerX}
        y1={wickTopY}
        x2={centerX}
        y2={bodyTopY}
        stroke={isGreen ? '#10b981' : '#ef4444'}
        strokeWidth={1}
      />
      
      {/* Pavio inferior */}
      <line
        x1={centerX}
        y1={bodyBottomY}
        x2={centerX}
        y2={wickBottomY}
        stroke={isGreen ? '#10b981' : '#ef4444'}
        strokeWidth={1}
      />
      
      {/* Corpo do candle */}
      <rect
        x={x + width * 0.2}
        y={bodyTopY}
        width={width * 0.6}
        height={Math.max(bodyBottomY - bodyTopY, 1)}
        fill={isGreen ? '#10b981' : '#ef4444'}
        stroke={isGreen ? '#10b981' : '#ef4444'}
        strokeWidth={1}
      />
    </g>
  )
}

// Componente customizado para renderizar múltiplos candlesticks
const CandlestickSeries = (props) => {
  const { data } = props
  
  return (
    <g>
      {data.map((item, index) => {
        const x = index * 60 + 40 // Espaçamento entre candles
        const width = 40
        const height = 300
        const y = 50
        
        return (
          <Candlestick
            key={index}
            payload={item}
            x={x}
            y={y}
            width={width}
            height={height}
          />
        )
      })}
    </g>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-lg">
        <p className="text-white font-medium">{`Horário: ${label}`}</p>
        <p className="text-green-400">{`Abertura: ${data.open.toFixed(2)}`}</p>
        <p className="text-blue-400">{`Máxima: ${data.high.toFixed(2)}`}</p>
        <p className="text-red-400">{`Mínima: ${data.low.toFixed(2)}`}</p>
        <p className="text-yellow-400">{`Fechamento: ${data.close.toFixed(2)}`}</p>
      </div>
    )
  }
  return null
}

const CandlestickChart = ({ data, signals = [] }) => {
  // Preparar dados para o gráfico
  const chartData = data.map((item, index) => ({
    ...item,
    index,
    // Adicionar valores para o eixo Y
    value: (item.high + item.low) / 2
  }))
  
  // Calcular range de preços para o eixo Y
  const allPrices = data.flatMap(d => [d.open, d.close, d.high, d.low])
  const minPrice = Math.min(...allPrices) * 0.999
  const maxPrice = Math.max(...allPrices) * 1.001
  
  return (
    <div className="w-full h-96 bg-slate-900/50 rounded-lg border border-slate-600 p-4">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
          <XAxis 
            dataKey="time" 
            stroke="#94a3b8"
            fontSize={12}
          />
          <YAxis 
            domain={[minPrice, maxPrice]}
            stroke="#94a3b8"
            fontSize={12}
            tickFormatter={(value) => value.toFixed(2)}
          />
          <Tooltip content={<CustomTooltip />} />
          
          {/* Renderizar candlesticks customizados */}
          {chartData.map((item, index) => {
            const isGreen = item.close > item.open
            const bodyHeight = Math.abs(item.close - item.open)
            const maxRange = maxPrice - minPrice
            
            return (
              <g key={index}>
                {/* Linha do pavio (wick) */}
                <line
                  x1={`${(index + 0.5) * (100 / chartData.length)}%`}
                  y1={`${((maxPrice - item.high) / maxRange) * 100}%`}
                  x2={`${(index + 0.5) * (100 / chartData.length)}%`}
                  y2={`${((maxPrice - item.low) / maxRange) * 100}%`}
                  stroke={isGreen ? '#10b981' : '#ef4444'}
                  strokeWidth={1}
                />
              </g>
            )
          })}
        </ComposedChart>
      </ResponsiveContainer>
      
      {/* Renderizar sinais de trading */}
      {signals.map((signal, index) => (
        <div
          key={index}
          className={`absolute text-sm font-bold ${
            signal.type === 'buy' 
              ? 'text-green-400' 
              : 'text-red-400'
          }`}
          style={{
            left: `${signal.position}%`,
            top: signal.type === 'buy' ? '90%' : '10%'
          }}
        >
          {signal.type === 'buy' ? '▲ COMPRA' : '▼ VENDA'}
        </div>
      ))}
    </div>
  )
}

export default CandlestickChart

