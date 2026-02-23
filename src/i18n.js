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
        subtitle: 'Arquitectura MLOps, IA Cuantitativa y Ejecución Híbrida.',
        mlopsTitle: '1. Pipeline MLOps de 6 Fases',
        mlopsDesc: 'Orquestación automatizada desde la ingesta de datos hasta el despliegue del modelo.',
        step1: 'Paso 1: Ingesta de Datos (yfinance + Caché)',
        step2: 'Paso 2: Feature Engineering (Generación de Tensores)',
        step3: 'Paso 3: Optimización Adaptativa (Optuna)',
        step4: 'Paso 4: Walk-Forward Analysis (WFA)',
        step5: 'Paso 5: Optimización TSL (Trailing Stop Loss)',
        step6: 'Paso 6: Entrenamiento Final (XGBoost)',
        quantTitle: '2. Cerebro Cuantitativo',
        modelTitle: 'Clasificación Ternaria (XGBoost)',
        modelDesc:
          'A diferencia de bots binarios, nuestra IA predice Compra, Venta o Hold, evitando operar en mercados sin tendencia (choppy markets).',
        lossTitle: 'Asymmetric Focal Loss (Penalización 2.0x)',
        lossDesc:
          'Programada para temer a las pérdidas. Aplicamos una penalización del 2.0x a los falsos positivos (compras equivocadas) para proteger el capital.',
        rfeTitle: 'Recursive Feature Elimination (RFE)',
        rfeDesc:
          'Calculamos una matriz exacta de 40 características técnicas, pero utilizamos un estimador \'Random Forest\' (Bosque Aleatorio) integrado en nuestro algoritmo RFE para purgar el ruido y aislar estrictamente las 20 señales de mayor correlación predictiva.',
        wfaTitle: 'Walk-Forward Analysis (WFA)',
        wfaDesc:
          'Evaluación mediante simulación en ventanas temporales secuenciales. Garantiza cero Look-Ahead Bias y métricas estrictamente realistas.',
        optunaTitle: 'Asignación Computacional Dinámica',
        optunaDesc:
          'Los activos complejos como RNDR reciben 100 iteraciones de red neuronal, mientras que activos rápidos reciben 50. Eficiencia máxima.',
        tslTitle: 'TSL Dinámico & Auto Break-Even',
        tslDesc:
          'Protección matemática. Break-Even automático al +1% cuando el ROI supera el 5%. Nunca dejamos que una ganancia se convierta en pérdida.',
        hybridTitle: '3. Motor de Ejecución Híbrido',
        hybridDesc:
          'Sincronización perfecta de mercados. El sistema opera Crypto 24/7, pero detecta automáticamente el horario de Wall Street (9:30-16:00 ET) antes de lanzar órdenes de Acciones Tradicionales.',
        hybridFriction:
          'Fricción Realista: Simulaciones penalizadas con 0,1% de comisión por trade para garantizar viabilidad en el mundo real.',
        codeTitle: 'Ejemplo de Asignación Lógica (Core)',
        impactModel:
          'Impacto: Saber cuándo NO operar es nuestra mayor ventaja. Protege la liquidez en mercados indecisos.',
        impactLoss:
          'Impacto: Preservación del capital. Preferimos omitir una operación dudosa que arriesgar dinero.',
        impactRfe:
          'Impacto: Eliminación del \'Overfitting\'. Validamos matemáticamente cada indicador antes de usarlo.',
        impactWfa:
          'Impacto: Transparencia. Resultados matemáticamente realistas, sin ilusiones de sobreajuste.',
        impactOptuna:
          'Impacto: Escalabilidad eficiente. Usamos el poder de la nube solo donde realmente importa.',
        impactTsl:
          'Impacto: Operaciones Risk-Free. Si el mercado nos da la razón, bloqueamos el capital al instante.',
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
        subtitle: 'MLOps Architecture, Quantitative AI, and Hybrid Execution.',
        mlopsTitle: '1. 6-Phase MLOps Pipeline',
        mlopsDesc: 'Automated orchestration from data ingestion to model deployment.',
        step1: 'Step 1: Data Ingestion (yfinance + Cache)',
        step2: 'Step 2: Feature Engineering (Tensor Generation)',
        step3: 'Step 3: Adaptive Optimization (Optuna)',
        step4: 'Step 4: Walk-Forward Analysis (WFA)',
        step5: 'Step 5: TSL Optimization (Trailing Stop Loss)',
        step6: 'Step 6: Final Training (XGBoost)',
        quantTitle: '2. Quantitative Brain',
        modelTitle: 'Ternary Classification (XGBoost)',
        modelDesc:
          'Unlike binary bots, our AI predicts Buy, Sell, or Hold, avoiding trades in choppy, trendless markets.',
        lossTitle: 'Asymmetric Focal Loss (2.0x Penalty)',
        lossDesc:
          'Programmed to fear losses. We apply a 2.0x penalty to false positives (wrong buys) to protect capital.',
        rfeTitle: 'Recursive Feature Elimination (RFE)',
        rfeDesc:
          'We calculate an exact matrix of 40 technical features, but utilize a \'Random Forest\' estimator embedded in our RFE algorithm to purge noise and strictly isolate the 20 signals with the highest predictive correlation.',
        wfaTitle: 'Walk-Forward Analysis (WFA)',
        wfaDesc:
          'Evaluation via simulation in sequential time windows. Ensures zero Look-Ahead Bias and strictly realistic metrics.',
        optunaTitle: 'Dynamic Computational Allocation',
        optunaDesc:
          'Complex assets like RNDR receive 100 neural iterations, while fast assets receive 50. Maximum efficiency.',
        tslTitle: 'Dynamic TSL & Auto Break-Even',
        tslDesc:
          'Mathematical protection. Automatic Break-Even at +1% when ROI exceeds 5%. We never let a gain turn into a loss.',
        hybridTitle: '3. Hybrid Execution Engine',
        hybridDesc:
          'Perfect market synchronization. The system runs Crypto 24/7 but automatically detects Wall Street hours (9:30-16:00 ET) before launching Traditional Equity orders.',
        hybridFriction:
          'Realistic Friction: Simulations are penalized with a 0.1% fee per trade to ensure real-world viability.',
        codeTitle: 'Logic Allocation Example (Core)',
        impactModel:
          'Impact: Knowing when NOT to trade is our edge. Protects liquidity in choppy markets.',
        impactLoss:
          'Impact: Capital preservation. We prefer missing a doubtful trade over risking money.',
        impactRfe:
          'Impact: Overfitting elimination. We mathematically validate every indicator before using it.',
        impactWfa:
          'Impact: Transparency. Mathematically realistic results, no over-optimized illusions.',
        impactOptuna:
          'Impact: Efficient scalability. We spend cloud compute power only where it matters.',
        impactTsl:
          'Impact: Risk-Free trades. If the market proves us right, we lock in capital instantly.',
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
