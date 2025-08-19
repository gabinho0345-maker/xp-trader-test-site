import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { TrendingUp, TrendingDown, BarChart3, Settings } from 'lucide-react'
import SimpleCandlestickChart from './components/SimpleCandlestickChart.jsx'
import DataManager from './components/DataManager.jsx'
import { analyzeSignals, formatSignalForDisplay } from './utils/tradingLogic.js'
import './App.css'

function App() {
  const [candleData, setCandleData] = useState([
    { time: '09:00', open: 5.20, high: 5.25, low: 5.18, close: 5.23 },
    { time: '09:01', open: 5.23, high: 5.28, low: 5.21, close: 5.26 },
    { time: '09:02', open: 5.26, high: 5.30, low: 5.24, close: 5.28 },
    { time: '09:03', open: 5.28, high: 5.32, low: 5.26, close: 5.30 },
    { time: '09:04', open: 5.30, high: 5.35, low: 5.28, close: 5.33 },
    { time: '09:05', open: 5.33, high: 5.38, low: 5.31, close: 5.35 },
    { time: '09:06', open: 5.35, high: 5.40, low: 5.33, close: 5.37 },
    { time: '09:07', open: 5.37, high: 5.42, low: 5.35, close: 5.39 },
    { time: '09:08', open: 5.39, high: 5.44, low: 5.37, close: 5.41 },
    { time: '09:09', open: 5.41, high: 5.46, low: 5.39, close: 5.43 },
    { time: '09:10', open: 5.43, high: 5.48, low: 5.41, close: 5.45 },
    { time: '09:11', open: 5.45, high: 5.50, low: 5.43, close: 5.47 },
    { time: '09:12', open: 5.47, high: 5.52, low: 5.45, close: 5.49 },
    { time: '09:13', open: 5.49, high: 5.54, low: 5.47, close: 5.51 },
    { time: '09:14', open: 5.51, high: 5.56, low: 5.49, close: 5.53 },
    { time: '09:15', open: 5.53, high: 5.58, low: 5.51, close: 5.55 },
    // Candle que pode gerar sinal de venda (alta seguida de baixa na resistência)
    { time: '09:16', open: 5.55, high: 5.58, low: 5.52, close: 5.53 },
    // Candle que pode gerar sinal de compra (baixa seguida de alta no suporte)
    { time: '09:17', open: 5.53, high: 5.56, low: 5.18, close: 5.54 },
  ])

  const [signals, setSignals] = useState([])
  const [newCandle, setNewCandle] = useState({
    time: '',
    open: '',
    high: '',
    low: '',
    close: ''
  })

  // Recalcular sinais sempre que os dados mudarem
  useEffect(() => {
    const detectedSignals = analyzeSignals(candleData)
    const formattedSignals = detectedSignals.map(formatSignalForDisplay)
    setSignals(formattedSignals)
  }, [candleData])

  const handleInputChange = (field, value) => {
    setNewCandle(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const addCandle = () => {
    if (!newCandle.time || !newCandle.open || !newCandle.high || !newCandle.low || !newCandle.close) {
      alert('Por favor, preencha todos os campos')
      return
    }

    const candle = {
      time: newCandle.time,
      open: parseFloat(newCandle.open),
      high: parseFloat(newCandle.high),
      low: parseFloat(newCandle.low),
      close: parseFloat(newCandle.close)
    }

    // Validar dados
    if (candle.high < Math.max(candle.open, candle.close) || 
        candle.low > Math.min(candle.open, candle.close)) {
      alert('Dados inválidos: High deve ser >= max(Open, Close) e Low deve ser <= min(Open, Close)')
      return
    }

    setCandleData(prev => [...prev, candle])
    setNewCandle({ time: '', open: '', high: '', low: '', close: '' })
  }

  const resetToDefaultData = () => {
    const defaultData = [
      { time: '09:00', open: 5.20, high: 5.25, low: 5.18, close: 5.23 },
      { time: '09:01', open: 5.23, high: 5.28, low: 5.21, close: 5.26 },
      { time: '09:02', open: 5.26, high: 5.30, low: 5.24, close: 5.28 },
      { time: '09:03', open: 5.28, high: 5.32, low: 5.26, close: 5.30 },
      { time: '09:04', open: 5.30, high: 5.35, low: 5.28, close: 5.33 },
      { time: '09:05', open: 5.33, high: 5.38, low: 5.31, close: 5.35 },
      { time: '09:06', open: 5.35, high: 5.40, low: 5.33, close: 5.37 },
      { time: '09:07', open: 5.37, high: 5.42, low: 5.35, close: 5.39 },
      { time: '09:08', open: 5.39, high: 5.44, low: 5.37, close: 5.41 },
      { time: '09:09', open: 5.41, high: 5.46, low: 5.39, close: 5.43 },
      { time: '09:10', open: 5.43, high: 5.48, low: 5.41, close: 5.45 },
      { time: '09:11', open: 5.45, high: 5.50, low: 5.43, close: 5.47 },
      { time: '09:12', open: 5.47, high: 5.52, low: 5.45, close: 5.49 },
      { time: '09:13', open: 5.49, high: 5.54, low: 5.47, close: 5.51 },
      { time: '09:14', open: 5.51, high: 5.56, low: 5.49, close: 5.53 },
      { time: '09:15', open: 5.53, high: 5.58, low: 5.51, close: 5.55 },
      { time: '09:16', open: 5.55, high: 5.58, low: 5.52, close: 5.53 },
      { time: '09:17', open: 5.53, high: 5.56, low: 5.18, close: 5.54 },
    ]
    setCandleData(defaultData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-white flex items-center justify-center gap-3">
            <BarChart3 className="h-10 w-10 text-blue-400" />
            XP Trader Nelogica - Mini Dólar
          </h1>
          <p className="text-blue-200 text-lg">
            Teste de Prompt para Sinais de Trading
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Chart Area */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Gráfico de Candlestick - Mini Dólar
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Visualização dos dados de preço com sinais de compra e venda
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SimpleCandlestickChart data={candleData} signals={signals} />
              </CardContent>
            </Card>
          </div>

          {/* Control Panel */}
          <div className="space-y-6">
            
            {/* Data Editor */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Editor de Dados
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Adicione ou edite dados de candlestick
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="time" className="text-slate-300">Horário</Label>
                    <Input 
                      id="time" 
                      placeholder="09:18" 
                      value={newCandle.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="open" className="text-slate-300">Abertura</Label>
                    <Input 
                      id="open" 
                      placeholder="5.33" 
                      value={newCandle.open}
                      onChange={(e) => handleInputChange('open', e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="high" className="text-slate-300">Máxima</Label>
                    <Input 
                      id="high" 
                      placeholder="5.38" 
                      value={newCandle.high}
                      onChange={(e) => handleInputChange('high', e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="low" className="text-slate-300">Mínima</Label>
                    <Input 
                      id="low" 
                      placeholder="5.31" 
                      value={newCandle.low}
                      onChange={(e) => handleInputChange('low', e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white" 
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="close" className="text-slate-300">Fechamento</Label>
                    <Input 
                      id="close" 
                      placeholder="5.35" 
                      value={newCandle.close}
                      onChange={(e) => handleInputChange('close', e.target.value)}
                      className="bg-slate-700 border-slate-600 text-white" 
                    />
                  </div>
                </div>
                <Button onClick={addCandle} className="w-full bg-blue-600 hover:bg-blue-700">
                  Adicionar Candle
                </Button>
              </CardContent>
            </Card>

            {/* Signals Panel */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Sinais Detectados</CardTitle>
                <CardDescription className="text-slate-300">
                  Sinais de compra e venda baseados na lógica do prompt
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {signals.length === 0 ? (
                    <p className="text-slate-400 text-center py-4">
                      Nenhum sinal detectado ainda
                    </p>
                  ) : (
                    signals.map((signal, index) => (
                      <div 
                        key={index}
                        className={`flex items-center gap-3 p-3 border rounded-lg ${
                          signal.type === 'buy' 
                            ? 'bg-green-900/30 border-green-700' 
                            : 'bg-red-900/30 border-red-700'
                        }`}
                      >
                        {signal.type === 'buy' ? (
                          <TrendingUp className="h-5 w-5 text-green-400" />
                        ) : (
                          <TrendingDown className="h-5 w-5 text-red-400" />
                        )}
                        <div className="flex-1">
                          <p className={`font-medium ${
                            signal.type === 'buy' ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {signal.text}
                          </p>
                          <p className="text-slate-400 text-sm">
                            {signal.time} - Preço: {signal.price.toFixed(2)}
                          </p>
                          {signal.reason && (
                            <p className="text-slate-500 text-xs mt-1">
                              {signal.reason}
                            </p>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Data Manager */}
            <DataManager 
              candleData={candleData}
              setCandleData={setCandleData}
              onReset={resetToDefaultData}
            />

            {/* Trading Logic Info */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-sm">Lógica de Trading</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-slate-300 space-y-2">
                <div>
                  <p className="font-medium text-green-400">Sinal de COMPRA:</p>
                  <p>• Candle de alta (Close &gt; Open)</p>
                  <p>• Low ≤ Menor Low dos últimos 15 candles</p>
                </div>
                <div>
                  <p className="font-medium text-red-400">Sinal de VENDA:</p>
                  <p>• Candle de baixa (Close &lt; Open)</p>
                  <p>• High ≥ Maior High dos últimos 15 candles</p>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </div>
  )
}

export default App

