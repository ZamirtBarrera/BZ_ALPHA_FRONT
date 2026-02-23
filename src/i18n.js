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
      documentation: {
        title: 'Documentación del Sistema',
        subtitle: 'Arquitectura técnica, indicadores y hoja de ruta.',
        secIndicators: '1. Indicadores Técnicos',
        indDesc: 'El bot procesa un tensor de datos utilizando indicadores clásicos combinados con volatilidad:',
        indList1: 'RSI & MACD: Momentum y divergencias de tendencia.',
        indList2: 'Bandas de Bollinger: Reversiones a la media y estallidos.',
        indList3: 'ATR (Average True Range): Dimensionamiento de posición dinámico.',
        secArch: '2. Arquitectura del Sistema',
        archDesc: 'El ecosistema está desacoplado para máxima seguridad y rendimiento:',
        archAWS: 'Backend (AWS Ubuntu): Motor Python ejecutando cron jobs, entrenamiento de modelos XGBoost y optimización Optuna.',
        archFront: 'Frontend (React/Vite): Single Page Application alojada en CDN para visualización en tiempo real.',
        secRoadmap: '3. Hoja de Ruta (SaaS)',
        roadmapDesc:
          'Fase 2: BZ ALPHA evolucionará a una plataforma Non-custodial. Los usuarios podrán conectar sus API Keys de brokers (ej. Alpaca) para que el bot ejecute operaciones en sus propias cuentas sin que nosotros custodiemos fondos.',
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
      documentation: {
        title: 'System Documentation',
        subtitle: 'Technical architecture, indicators, and roadmap.',
        secIndicators: '1. Technical Indicators',
        indDesc: 'The bot processes a data tensor using classic indicators combined with volatility metrics:',
        indList1: 'RSI & MACD: Momentum and trend divergences.',
        indList2: 'Bollinger Bands: Mean reversions and breakouts.',
        indList3: 'ATR (Average True Range): Dynamic position sizing.',
        secArch: '2. System Architecture',
        archDesc: 'The ecosystem is decoupled for maximum security and performance:',
        archAWS: 'Backend (AWS Ubuntu): Python engine running cron jobs, XGBoost model training, and Optuna optimization.',
        archFront: 'Frontend (React/Vite): Single Page Application hosted on CDN for real-time visualization.',
        secRoadmap: '3. Roadmap (SaaS)',
        roadmapDesc:
          'Phase 2: BZ ALPHA will evolve into a Non-custodial platform. Users will connect their broker API Keys (e.g., Alpaca) allowing the bot to execute trades in their own accounts without us holding funds.',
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
