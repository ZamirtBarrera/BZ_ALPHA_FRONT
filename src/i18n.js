import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  es: {
    translation: {
      nav: {
        dashboard: 'Dashboard',
        history: 'Historial',
        technology: 'Tecnología',
        documentation: 'Documentación',
        changeLanguage: 'Cambiar Idioma',
      },
      pages: {
        dashboard: 'Dashboard',
        history: 'Historial',
        technology: 'Tecnología',
        documentation: 'Documentación',
      },
      dashboard: {
        heroText:
          'Trading sin emociones. Resultados respaldados por datos. BZ ALPHA es un ecosistema algorítmico de alta frecuencia que aprende de los mercados volátiles para capturar Alpha y proteger el capital 24/7.',
        live: 'LIVE',
        capitalTotal: 'Capital Total',
        roiTotal: 'ROI Total',
        profitFactor: 'Factor de Beneficio',
        winRate: 'Tasa de Acierto',
        maxDrawdown: 'Drawdown Máximo',
        equityCurve: 'Curva de Rendimiento',
        eliteSquad: 'El Escuadrón de Élite (Tier 1)',
        systemLog: 'Registro del Sistema',
        asset: 'Activo',
        roi: 'ROI',
        config: 'Config',
        bestClass: 'Best Class',
        botStatus: 'ONLINE - Escaneando mercados...',
        waitingEvents: 'Esperando eventos...',
        dayLabel: 'Día',
        equityLabel: 'Equity',
      },
      history: {
        title: 'Historial de Operaciones',
        subtitle: 'Registro inmutable de decisiones algorítmicas.',
        filterAll: 'Todas',
        filterWinners: 'Ganadoras',
        filterLosers: 'Perdedoras',
        colTradeId: 'ID Trade',
        colAsset: 'Activo',
        colType: 'Tipo',
        colEntry: 'Entrada',
        colExit: 'Salida',
        colPnl: 'Rendimiento (PnL)',
        statusClosed: 'Cerrada',
      },
      technology: {
        title: 'Tecnología Central',
        subtitle: 'Arquitectura de Machine Learning y gestión de riesgo adaptativa.',
        modelTitle: 'Motor Predictivo: XGBoost',
        modelDesc:
          'Utilizamos Gradient Boosting extremo para analizar múltiples dimensiones de datos del mercado. El modelo detecta patrones no lineales en indicadores técnicos que escapan al análisis humano tradicional.',
        optunaTitle: 'Optimización Adaptativa (Optuna)',
        optunaDesc:
          'No todos los activos son iguales. Nuestro pipeline asigna poder computacional dinámicamente. Activos complejos como RNDR reciben 100 iteraciones de red neuronal, mientras que activos de alta velocidad reciben 50, maximizando la eficiencia.',
        riskTitle: 'Guardián de Riesgo Dinámico',
        riskDesc:
          'Un subsistema independiente monitorea la volatilidad macro. Si el mercado entra en pánico (VIX alto o caídas abruptas), el Guardián reduce automáticamente la exposición de la flota o fuerza cierres preventivos.',
        codeTitle: 'Ejemplo de Asignación Lógica (Core)',
      },
    },
  },
  en: {
    translation: {
      nav: {
        dashboard: 'Dashboard',
        history: 'History',
        technology: 'Technology',
        documentation: 'Documentation',
        changeLanguage: 'Change Language',
      },
      pages: {
        dashboard: 'Dashboard',
        history: 'History',
        technology: 'Technology',
        documentation: 'Documentation',
      },
      dashboard: {
        heroText:
          'Emotionless trading. Data-driven results. BZ ALPHA is a high-frequency algorithmic ecosystem that learns from volatile markets to capture Alpha and protect capital 24/7.',
        live: 'LIVE',
        capitalTotal: 'Total Equity',
        roiTotal: 'Total ROI',
        profitFactor: 'Profit Factor',
        winRate: 'Win Rate',
        maxDrawdown: 'Max Drawdown',
        equityCurve: 'Equity Curve',
        eliteSquad: 'The Elite Squad (Tier 1)',
        systemLog: 'System Log',
        asset: 'Asset',
        roi: 'ROI',
        config: 'Config',
        bestClass: 'Best Class',
        botStatus: 'ONLINE - Scanning Markets...',
        waitingEvents: 'Waiting for events...',
        dayLabel: 'Day',
        equityLabel: 'Equity',
      },
      history: {
        title: 'Trade History',
        subtitle: 'Immutable record of algorithmic decisions.',
        filterAll: 'All',
        filterWinners: 'Winners',
        filterLosers: 'Losers',
        colTradeId: 'Trade ID',
        colAsset: 'Asset',
        colType: 'Type',
        colEntry: 'Entry',
        colExit: 'Exit',
        colPnl: 'Return (PnL)',
        statusClosed: 'Closed',
      },
      technology: {
        title: 'Core Technology',
        subtitle: 'Machine Learning architecture and adaptive risk management.',
        modelTitle: 'Predictive Engine: XGBoost',
        modelDesc:
          'We use extreme Gradient Boosting to analyze multiple dimensions of market data. The model detects non-linear patterns in technical indicators that escape traditional human analysis.',
        optunaTitle: 'Adaptive Optimization (Optuna)',
        optunaDesc:
          'Not all assets are created equal. Our pipeline allocates computational power dynamically. Complex assets like RNDR receive 100 neural network iterations, while high-velocity assets receive 50, maximizing efficiency.',
        riskTitle: 'Dynamic Risk Guardian',
        riskDesc:
          'An independent subsystem monitors macro volatility. If the market panics (high VIX or flash crashes), the Guardian automatically reduces fleet exposure or forces preventive closures.',
        codeTitle: 'Logic Allocation Example (Core)',
      },
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'es',
  fallbackLng: 'es',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
