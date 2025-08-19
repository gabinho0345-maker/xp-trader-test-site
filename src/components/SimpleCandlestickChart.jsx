import React from 'react'

const SimpleCandlestickChart = ({ data, signals = [] }) => {
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-96 bg-slate-900/50 rounded-lg border border-slate-600 flex items-center justify-center">
        <p className="text-slate-400 text-lg">Nenhum dado disponível</p>
      </div>
    )
  }

  // Calcular range de preços
  const allPrices = data.flatMap(d => [d.open, d.close, d.high, d.low])
  const minPrice = Math.min(...allPrices)
  const maxPrice = Math.max(...allPrices)
  const priceRange = maxPrice - minPrice
  const padding = priceRange * 0.1 // 10% de padding

  const chartHeight = 300
  const chartWidth = 600
  const candleWidth = Math.max(10, (chartWidth - 100) / data.length - 5)
  const candleSpacing = (chartWidth - 100) / data.length

  // Função para converter preço em coordenada Y
  const priceToY = (price) => {
    return chartHeight - ((price - minPrice + padding) / (priceRange + 2 * padding)) * chartHeight
  }

  return (
    <div className="w-full h-96 bg-slate-900/50 rounded-lg border border-slate-600 p-4 relative overflow-hidden">
      <svg width="100%" height="100%" viewBox={`0 0 ${chartWidth} ${chartHeight + 60}`}>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
          const y = ratio * chartHeight
          const price = maxPrice + padding - ratio * (priceRange + 2 * padding)
          return (
            <g key={index}>
              <line
                x1={50}
                y1={y}
                x2={chartWidth - 50}
                y2={y}
                stroke="#475569"
                strokeDasharray="2 2"
                strokeWidth={0.5}
              />
              <text
                x={45}
                y={y + 4}
                fill="#94a3b8"
                fontSize="10"
                textAnchor="end"
              >
                {price.toFixed(2)}
              </text>
            </g>
          )
        })}

        {/* Candlesticks */}
        {data.map((candle, index) => {
          const x = 50 + index * candleSpacing + candleSpacing / 2
          const isGreen = candle.close > candle.open
          
          const highY = priceToY(candle.high)
          const lowY = priceToY(candle.low)
          const openY = priceToY(candle.open)
          const closeY = priceToY(candle.close)
          
          const bodyTop = Math.min(openY, closeY)
          const bodyBottom = Math.max(openY, closeY)
          const bodyHeight = Math.max(bodyBottom - bodyTop, 1)

          return (
            <g key={index}>
              {/* Pavio (wick) */}
              <line
                x1={x}
                y1={highY}
                x2={x}
                y2={lowY}
                stroke={isGreen ? '#10b981' : '#ef4444'}
                strokeWidth={1}
              />
              
              {/* Corpo do candle */}
              <rect
                x={x - candleWidth / 2}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                fill={isGreen ? '#10b981' : '#ef4444'}
                stroke={isGreen ? '#10b981' : '#ef4444'}
                strokeWidth={1}
              />
              
              {/* Horário no eixo X */}
              <text
                x={x}
                y={chartHeight + 20}
                fill="#94a3b8"
                fontSize="10"
                textAnchor="middle"
              >
                {candle.time}
              </text>
            </g>
          )
        })}

        {/* Sinais de trading */}
        {signals.map((signal, index) => {
          const candleIndex = data.findIndex(d => d.time === signal.time)
          if (candleIndex === -1) return null
          
          const x = 50 + candleIndex * candleSpacing + candleSpacing / 2
          const candle = data[candleIndex]
          const y = signal.type === 'buy' 
            ? priceToY(candle.low) + 15 
            : priceToY(candle.high) - 15

          return (
            <g key={`signal-${index}`}>
              <text
                x={x}
                y={y}
                fill={signal.type === 'buy' ? '#10b981' : '#ef4444'}
                fontSize="12"
                fontWeight="bold"
                textAnchor="middle"
              >
                {signal.type === 'buy' ? '▲' : '▼'}
              </text>
              <text
                x={x}
                y={y + (signal.type === 'buy' ? 12 : -8)}
                fill={signal.type === 'buy' ? '#10b981' : '#ef4444'}
                fontSize="8"
                textAnchor="middle"
              >
                {signal.type === 'buy' ? 'COMPRA' : 'VENDA'}
              </text>
            </g>
          )
        })}
      </svg>
      
      {/* Tooltip area (pode ser expandido futuramente) */}
      <div className="absolute top-2 left-2 text-xs text-slate-400">
        Mini Dólar - {data.length} candles
      </div>
    </div>
  )
}

export default SimpleCandlestickChart

