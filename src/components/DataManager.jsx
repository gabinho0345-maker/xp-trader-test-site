import React from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Download, Upload, Trash2, RefreshCw } from 'lucide-react'

const DataManager = ({ candleData, setCandleData, onReset }) => {
  
  const exportData = () => {
    const dataStr = JSON.stringify(candleData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = `mini-dolar-data-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const importData = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result)
        
        // Validar estrutura dos dados
        if (Array.isArray(importedData) && importedData.length > 0) {
          const isValid = importedData.every(candle => 
            candle.time && 
            typeof candle.open === 'number' &&
            typeof candle.high === 'number' &&
            typeof candle.low === 'number' &&
            typeof candle.close === 'number'
          )
          
          if (isValid) {
            setCandleData(importedData)
            alert(`${importedData.length} candles importados com sucesso!`)
          } else {
            alert('Formato de dados inválido. Verifique se todos os candles têm os campos necessários.')
          }
        } else {
          alert('Arquivo deve conter um array de dados de candlestick.')
        }
      } catch (error) {
        alert('Erro ao ler o arquivo. Verifique se é um JSON válido.')
      }
    }
    reader.readAsText(file)
    
    // Limpar o input para permitir reimportar o mesmo arquivo
    event.target.value = ''
  }

  const resetToDefault = () => {
    if (confirm('Tem certeza que deseja resetar todos os dados para o padrão inicial?')) {
      onReset()
    }
  }

  const clearAllData = () => {
    if (confirm('Tem certeza que deseja limpar todos os dados? Esta ação não pode ser desfeita.')) {
      setCandleData([])
    }
  }

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <RefreshCw className="h-5 w-5" />
          Gerenciar Dados
        </CardTitle>
        <CardDescription className="text-slate-300">
          Salvar, carregar ou resetar dados de candlestick
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        
        {/* Exportar dados */}
        <Button 
          onClick={exportData}
          className="w-full bg-green-600 hover:bg-green-700 flex items-center gap-2"
        >
          <Download className="h-4 w-4" />
          Exportar Dados ({candleData.length} candles)
        </Button>

        {/* Importar dados */}
        <div>
          <input
            type="file"
            accept=".json"
            onChange={importData}
            className="hidden"
            id="import-file"
          />
          <Button 
            onClick={() => document.getElementById('import-file').click()}
            className="w-full bg-blue-600 hover:bg-blue-700 flex items-center gap-2"
          >
            <Upload className="h-4 w-4" />
            Importar Dados
          </Button>
        </div>

        {/* Resetar para padrão */}
        <Button 
          onClick={resetToDefault}
          variant="outline"
          className="w-full border-slate-600 text-slate-300 hover:bg-slate-700 flex items-center gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Resetar para Padrão
        </Button>

        {/* Limpar todos os dados */}
        <Button 
          onClick={clearAllData}
          variant="destructive"
          className="w-full flex items-center gap-2"
        >
          <Trash2 className="h-4 w-4" />
          Limpar Todos os Dados
        </Button>

        {/* Informações */}
        <div className="text-xs text-slate-400 pt-2 border-t border-slate-600">
          <p>• Exporte seus dados para backup</p>
          <p>• Importe dados de arquivos JSON</p>
          <p>• Use "Resetar" para voltar aos dados iniciais</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default DataManager

