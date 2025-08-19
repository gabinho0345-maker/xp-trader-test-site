# XP Trader Nelogica - Teste de Prompt Mini Dólar

Este é um site web interativo para testar prompts de trading da XP Trader Nelogica no gráfico de mini dólar. O sistema implementa a lógica de sinais de compra e venda baseada no código fornecido.

## 🚀 Funcionalidades

### Gráfico de Candlestick Interativo
- Visualização em tempo real dos dados de preço
- Gráfico de candlestick customizado com cores verde/vermelho
- Exibição automática de sinais de trading no gráfico
- Escala automática baseada nos dados

### Lógica de Trading Implementada
O sistema implementa exatamente a lógica do prompt original:

**Sinal de COMPRA (▲):**
- Candle atual de alta (Close > Open)
- Low do candle atual ≤ Lowest Low dos últimos 15 candles

**Sinal de VENDA (▼):**
- Candle atual de baixa (Close < Open)
- High do candle atual ≥ Highest High dos últimos 15 candles

### Editor de Dados Totalmente Editável
- Adicionar novos candles manualmente
- Validação automática dos dados inseridos
- Recálculo automático dos sinais após cada adição
- Interface intuitiva com campos separados para cada valor

### Gerenciamento de Dados
- **Exportar:** Salva todos os dados em arquivo JSON
- **Importar:** Carrega dados de arquivos JSON externos
- **Resetar:** Volta aos dados padrão iniciais
- **Limpar:** Remove todos os dados (com confirmação)

### Painel de Sinais
- Lista todos os sinais detectados em tempo real
- Mostra horário, preço e razão de cada sinal
- Cores diferenciadas para compra (verde) e venda (vermelho)
- Explicação detalhada da lógica aplicada

## 🛠️ Como Usar

### 1. Visualizar Dados Existentes
- O site carrega com dados de exemplo do mini dólar
- Os sinais são calculados automaticamente
- Observe as setas no gráfico e a lista de sinais detectados

### 2. Adicionar Novos Candles
1. Preencha os campos no "Editor de Dados":
   - **Horário:** Formato HH:MM (ex: 09:18)
   - **Abertura:** Preço de abertura (ex: 5.54)
   - **Máxima:** Preço máximo (ex: 5.60)
   - **Mínima:** Preço mínimo (ex: 5.52)
   - **Fechamento:** Preço de fechamento (ex: 5.58)
2. Clique em "Adicionar Candle"
3. Os sinais são recalculados automaticamente

### 3. Gerenciar Dados
- **Exportar:** Clique em "Exportar Dados" para baixar um arquivo JSON
- **Importar:** Clique em "Importar Dados" e selecione um arquivo JSON válido
- **Resetar:** Use "Resetar para Padrão" para voltar aos dados iniciais
- **Limpar:** Use "Limpar Todos os Dados" para começar do zero

### 4. Interpretar Sinais
- **▲ COMPRA (Verde):** Indica oportunidade de compra
- **▼ VENDA (Vermelho):** Indica oportunidade de venda
- Cada sinal mostra o horário, preço e explicação da lógica

## 📊 Estrutura dos Dados

Os dados de candlestick seguem o formato JSON:

```json
[
  {
    "time": "09:00",
    "open": 5.20,
    "high": 5.25,
    "low": 5.18,
    "close": 5.23
  }
]
```

### Validações Automáticas
- `high` deve ser ≥ max(open, close)
- `low` deve ser ≤ min(open, close)
- Todos os campos são obrigatórios
- Valores devem ser numéricos válidos

## 🔧 Tecnologias Utilizadas

- **React 18** - Framework principal
- **Tailwind CSS** - Estilização
- **Shadcn/UI** - Componentes de interface
- **Lucide Icons** - Ícones
- **Vite** - Build tool
- **JavaScript ES6+** - Lógica de negócio

## 📝 Código Original Implementado

O sistema traduz fielmente a lógica do prompt original:

```pascal
begin
  // Sinal de COMPRA
  If (Close > Open) and (Low <= Lowest(Low, 15)) Then
    PlotText("▲ COMPRA", Low - 0.5, RGB(0, 255, 0));

  // Sinal de VENDA
  If (Close < Open) and (High >= Highest(High, 15)) Then
    PlotText("▼ VENDA", High + 0.5, RGB(255, 0, 0));
end;
```

## 🎯 Casos de Teste

### Cenário 1: Sinal de Compra
- Adicione um candle com Close > Open
- Certifique-se que Low seja igual ou menor que o menor Low dos últimos 15 candles
- Observe o sinal ▲ COMPRA aparecer

### Cenário 2: Sinal de Venda
- Adicione um candle com Close < Open
- Certifique-se que High seja igual ou maior que o maior High dos últimos 15 candles
- Observe o sinal ▼ VENDA aparecer

### Cenário 3: Sem Sinal
- Adicione candles que não atendam às condições
- Verifique que nenhum sinal é gerado

## 🚀 Desenvolvimento Local

Para executar localmente:

```bash
# Instalar dependências
npm install

# Executar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 📱 Responsividade

O site é totalmente responsivo e funciona em:
- Desktop (1920x1080+)
- Tablet (768x1024)
- Mobile (375x667+)

## 🔒 Segurança

- Validação de dados no frontend
- Sanitização de entradas
- Confirmações para ações destrutivas
- Tratamento de erros robusto

---

**Desenvolvido para XP Trader Nelogica - Teste de Prompt Mini Dólar**



### Importação de Dados XLSX
- Agora você pode importar dados de arquivos `.xlsx` diretamente para o site.
- As colunas esperadas no seu arquivo Excel são: `Horario` ou `Time`, `Abertura` ou `Open`, `Maxima` ou `High`, `Minima` ou `Low`, `Fechamento` ou `Close`.



