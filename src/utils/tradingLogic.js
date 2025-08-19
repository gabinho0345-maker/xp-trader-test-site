// Lógica de Trading baseada no prompt da XP Trader Nelogica
// Traduzida do código original para JavaScript

/**
 * Calcula o menor valor Low dos últimos N candles
 * @param {Array} data - Array de dados de candlestick
 * @param {number} index - Índice do candle atual
 * @param {number} periods - Número de períodos para calcular (padrão: 15)
 * @returns {number} Menor valor Low
 */
export const getLowestLow = (data, index, periods = 15) => {
  const startIndex = Math.max(0, index - periods + 1)
  const endIndex = index + 1
  const slice = data.slice(startIndex, endIndex)
  
  if (slice.length === 0) return 0
  
  return Math.min(...slice.map(candle => candle.low))
}

/**
 * Calcula o maior valor High dos últimos N candles
 * @param {Array} data - Array de dados de candlestick
 * @param {number} index - Índice do candle atual
 * @param {number} periods - Número de períodos para calcular (padrão: 15)
 * @returns {number} Maior valor High
 */
export const getHighestHigh = (data, index, periods = 15) => {
  const startIndex = Math.max(0, index - periods + 1)
  const endIndex = index + 1
  const slice = data.slice(startIndex, endIndex)
  
  if (slice.length === 0) return 0
  
  return Math.max(...slice.map(candle => candle.high))
}

/**
 * Verifica se um candle é de alta (Close > Open)
 * @param {Object} candle - Dados do candle
 * @returns {boolean} True se for candle de alta
 */
export const isBullishCandle = (candle) => {
  return candle.close > candle.open
}

/**
 * Verifica se um candle é de baixa (Close < Open)
 * @param {Object} candle - Dados do candle
 * @returns {boolean} True se for candle de baixa
 */
export const isBearishCandle = (candle) => {
  return candle.close < candle.open
}

/**
 * Detecta sinal de COMPRA baseado na lógica do prompt
 * Condições:
 * 1. Candle atual de alta (Close > Open)
 * 2. Low do candle atual <= Lowest Low dos últimos 15 candles
 * @param {Array} data - Array completo de dados
 * @param {number} index - Índice do candle atual
 * @returns {Object|null} Objeto com dados do sinal ou null se não houver sinal
 */
export const detectBuySignal = (data, index) => {
  if (index < 0 || index >= data.length) return null
  
  const currentCandle = data[index]
  
  // Condição 1: Candle atual de alta
  const isBullish = isBullishCandle(currentCandle)
  
  // Condição 2: Low atual <= Lowest Low dos últimos 15 candles
  const lowestLow = getLowestLow(data, index, 15)
  const isAtSupport = currentCandle.low <= lowestLow
  
  if (isBullish && isAtSupport) {
    return {
      type: 'buy',
      time: currentCandle.time,
      price: currentCandle.low - 0.5, // Posição da seta (abaixo do candle)
      actualPrice: currentCandle.close,
      reason: `Candle de alta (${currentCandle.close} > ${currentCandle.open}) e Low (${currentCandle.low}) no suporte (${lowestLow.toFixed(2)})`
    }
  }
  
  return null
}

/**
 * Detecta sinal de VENDA baseado na lógica do prompt
 * Condições:
 * 1. Candle atual de baixa (Close < Open)
 * 2. High do candle atual >= Highest High dos últimos 15 candles
 * @param {Array} data - Array completo de dados
 * @param {number} index - Índice do candle atual
 * @returns {Object|null} Objeto com dados do sinal ou null se não houver sinal
 */
export const detectSellSignal = (data, index) => {
  if (index < 0 || index >= data.length) return null
  
  const currentCandle = data[index]
  
  // Condição 1: Candle atual de baixa
  const isBearish = isBearishCandle(currentCandle)
  
  // Condição 2: High atual >= Highest High dos últimos 15 candles
  const highestHigh = getHighestHigh(data, index, 15)
  const isAtResistance = currentCandle.high >= highestHigh
  
  if (isBearish && isAtResistance) {
    return {
      type: 'sell',
      time: currentCandle.time,
      price: currentCandle.high + 0.5, // Posição da seta (acima do candle)
      actualPrice: currentCandle.close,
      reason: `Candle de baixa (${currentCandle.close} < ${currentCandle.open}) e High (${currentCandle.high}) na resistência (${highestHigh.toFixed(2)})`
    }
  }
  
  return null
}

/**
 * Analisa todos os candles e detecta sinais de compra e venda
 * @param {Array} data - Array completo de dados de candlestick
 * @returns {Array} Array de sinais detectados
 */
export const analyzeSignals = (data) => {
  const signals = []
  
  // Começar a partir do 15º candle para ter dados suficientes para análise
  for (let i = 14; i < data.length; i++) {
    const buySignal = detectBuySignal(data, i)
    const sellSignal = detectSellSignal(data, i)
    
    if (buySignal) {
      signals.push(buySignal)
    }
    
    if (sellSignal) {
      signals.push(sellSignal)
    }
  }
  
  return signals
}

/**
 * Formata um sinal para exibição
 * @param {Object} signal - Objeto do sinal
 * @returns {Object} Sinal formatado para exibição
 */
export const formatSignalForDisplay = (signal) => {
  return {
    type: signal.type,
    time: signal.time,
    price: signal.actualPrice,
    text: signal.type === 'buy' ? '▲ COMPRA' : '▼ VENDA',
    color: signal.type === 'buy' ? '#10b981' : '#ef4444',
    reason: signal.reason
  }
}

