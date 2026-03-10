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
        performance: 'Rendimiento',
        changeLanguage: 'Cambiar Idioma',
      },
      pages: {
        dashboard: 'Dashboard',
        history: 'Historial',
        technology: 'Tecnología',
        documentation: 'Documentación',
        performance: 'Rendimiento',
      },
      dashboard: {
        heroText:
          'La evolución del trading cuantitativo. BZ Alpha combina modelos predictivos de Machine Learning con una arquitectura de gestión de riesgo militar, superando sistemáticamente las estrategias tradicionales de \'Buy & Hold\' en cualquier condición de mercado.',
        heroSpecs: {
          spec1: 'Motor ML: Modelos XGBoost Predictivos',
          spec2: 'Ejecución: Validación de Alta Frecuencia',
          spec3: 'Riesgo: Circuit Breakers Dinámicos',
        },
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
        subtitle: 'Especificaciones técnicas, gestión de capital y arquitectura de red.',
        sec1Title: '1. Tensor de Datos (40 Indicadores)',
        sec1Desc: 'El modelo procesa una matriz multidimensional categorizada en 4 pilares:',
        catTrend: 'Tendencia (11): SMAs, EMAs, Nube de Ichimoku.',
        catMomentum: 'Momentum (8): RSI, MACD, Oscilador Estocástico.',
        catVol: 'Volatilidad (13): Bandas Bollinger, Keltner, ATR.',
        catVolume: 'Volumen (8): OBV, Chaikin Money Flow.',
        adxGate: 'Compuerta de Confirmación: Filtro ADX > 25',
        adxDesc:
          'Regla Inquebrantable: El algoritmo tiene prohibido ejecutar órdenes en mercados laterales (choppy markets). El ADX debe superar el umbral de 25 para confirmar fuerza de tendencia.',
        sec2Title: '2. Gestión de Capital (Tiered Portfolio)',
        sec2Desc: 'El riesgo se distribuye matemáticamente según la calidad y volatilidad histórica del activo (60/30/10):',
        tier1: 'Tier 1 (Elite - 60%): FTM, RNDR, BNB, SOL, MATIC.',
        tier2: 'Tier 2 (Strong - 30%): DOGE, NVDA, TSLA, BTC.',
        tier3: 'Tier 3 (Speculative - 10%): MARA, AVAX, NEAR, MSTR.',
        smartScale: 'Smart Scale & Calidad Estricta',
        scaleDesc:
          'El tamaño de la posición (Position Sizing) es dinámico basado en el ATR. Además, ningún modelo se despliega a producción si su Profit Factor histórico es inferior a 2.0.',
        sec3Title: '3. Arquitectura y Telemetría',
        sec3Desc: 'Ecosistema desacoplado diseñado para alta disponibilidad y tolerancia a fallos.',
        archAws: 'Backend (AWS / Python): Ejecuta el orquestador MLOps 24/7.',
        archBroker: 'Ejecución (Alpaca API): Conexión directa y non-custodial.',
        archReact: 'Frontend (React): Interfaz de monitoreo en tiempo real.',
        archCache:
          'Resiliencia (Caché Local): Sistema anti-caídas. El bot sobrevive a desconexiones de APIs externas usando cachés .pkl y .db.',
        archTelegram:
          'Telemetría (Telegram): El Portfolio Manager recibe alertas push de cada decisión en tiempo real.',
        sec4Title: '4. Seguridad y Gestión de Crisis',
        sec4Desc: 'Mecanismos de grado institucional para la protección extrema del capital.',
        secHybrid: 'Salida Híbrida (XGBoost)',
        secHybridDesc:
          'No dependemos de Stop Losses estáticos. Nuestro modelo clasificador principal (XGBoost) evalúa el tensor de 40 variables en tiempo real y emite una señal de venta forzada si la estructura matemática de la tendencia colapsa.',
        secNonCustodial: 'Arquitectura Non-Custodial',
        secNonCustodialDesc:
          'Seguridad absoluta. Operamos vía API Keys con permisos restringidos (Trade-Only). El sistema envía instrucciones, pero nunca tiene acceso a retirar o mover tus fondos.',
        secCircuit: 'Circuit Breakers (Kill Switch)',
        secCircuitDesc:
          'Ante eventos de cisne negro o Flash Crashes que superen el umbral de drawdown diario máximo, el sistema detiene todas las compras y liquida posiciones en riesgo automáticamente.',
      },
      portfolio: {
        title: 'Rendimiento del Portafolio',
        subtitle: 'Resultados reales del Backtest v2.0 (180 Días) sobre 20 activos.',
        kpiTitle: 'Simulación Global (180 Días)',
        kpiCapital: 'Capital Inicial: $10,000 → Final: $23,962.65',
        kpiRoi: 'ROI Global: +139.63%',
        edgeTitle: 'La Ventaja Matemática (Asimetría)',
        edgeDesc: 'No necesitamos tener siempre la razón. Cortamos las pérdidas rápido y dejamos correr las ganancias.',
        edgeWin: 'Beneficio Promedio (Win): +17.92%',
        edgeLoss: 'Pérdida Promedio (Loss): -4.07%',
        edgeWr: 'Win Rate Promedio: 33.0%',
        riskTitle: 'Resiliencia: BZ Alpha vs Buy & Hold',
        riskDesc:
          'Protección de capital extrema. Mientras el mercado tradicional sufre caídas devastadoras, el Guardián de Riesgo mantiene la cuenta estable.',
        riskDdAlpha: 'Max Drawdown (BZ Alpha): -15.09%',
        riskDdBh: 'Max Drawdown (Buy & Hold): -83.25%',
        tableTitle: 'Leaderboard de la Flota (Tiers)',
        thAsset: 'Activo',
        thReturn: 'Rendimiento',
        thPf: 'Profit Factor',
        thTier: 'Tier',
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
        performance: 'Performance',
        changeLanguage: 'Change Language',
      },
      pages: {
        dashboard: 'Dashboard',
        history: 'History',
        technology: 'Technology',
        documentation: 'Documentation',
        performance: 'Performance',
      },
      dashboard: {
        heroText:
          'The evolution of quantitative trading. BZ Alpha combines predictive Machine Learning models with military-grade risk management architecture, consistently outperforming traditional \'Buy & Hold\' strategies in any market condition.',
        heroSpecs: {
          spec1: 'ML Engine: Predictive XGBoost Models',
          spec2: 'Execution: High-Frequency Validation',
          spec3: 'Risk: Dynamic Circuit Breakers',
        },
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
        subtitle: 'Technical specifications, capital management, and network architecture.',
        sec1Title: '1. Data Tensor (40 Indicators)',
        sec1Desc: 'The model processes a multidimensional matrix categorized into 4 pillars:',
        catTrend: 'Trend (11): SMAs, EMAs, Ichimoku Cloud.',
        catMomentum: 'Momentum (8): RSI, MACD, Stochastic Oscillator.',
        catVol: 'Volatility (13): Bollinger Bands, Keltner, ATR.',
        catVolume: 'Volume (8): OBV, Chaikin Money Flow.',
        adxGate: 'Confirmation Gate: ADX > 25 Filter',
        adxDesc:
          'Unbreakable Rule: The algorithm is forbidden to execute orders in sideways (choppy) markets. ADX must exceed the 25 threshold to confirm trend strength.',
        sec2Title: '2. Capital Management (Tiered Portfolio)',
        sec2Desc: 'Risk is distributed mathematically by asset quality and historical volatility (60/30/10):',
        tier1: 'Tier 1 (Elite - 60%): FTM, RNDR, BNB, SOL, MATIC.',
        tier2: 'Tier 2 (Strong - 30%): DOGE, NVDA, TSLA, BTC.',
        tier3: 'Tier 3 (Speculative - 10%): MARA, AVAX, NEAR, MSTR.',
        smartScale: 'Smart Scale & Strict Quality',
        scaleDesc:
          'Position sizing is dynamic based on ATR. Furthermore, no model is deployed to production if its historical Profit Factor is below 2.0.',
        sec3Title: '3. Architecture and Telemetry',
        sec3Desc: 'Decoupled ecosystem designed for high availability and fault tolerance.',
        archAws: 'Backend (AWS / Python): Runs the MLOps orchestrator 24/7.',
        archBroker: 'Execution (Alpaca API): Direct, non-custodial connection.',
        archReact: 'Frontend (React): Real-time monitoring interface.',
        archCache:
          'Resilience (Local Cache): Anti-outage system. The bot survives external API disconnections using .pkl and .db caches.',
        archTelegram:
          'Telemetry (Telegram): The Portfolio Manager receives push alerts for every decision in real time.',
        sec4Title: '4. Security and Crisis Management',
        sec4Desc: 'Institutional-grade mechanisms for extreme capital protection.',
        secHybrid: 'Hybrid Exit (XGBoost)',
        secHybridDesc:
          'We do not rely on static Stop Losses. Our primary classifier model (XGBoost) evaluates the 40-feature tensor in real-time and issues a forced sell signal if the mathematical structure of the trend collapses.',
        secNonCustodial: 'Non-Custodial Architecture',
        secNonCustodialDesc:
          'Absolute security. We operate via API Keys with restricted permissions (Trade-Only). The system sends instructions but never has access to withdraw funds.',
        secCircuit: 'Circuit Breakers (Kill Switch)',
        secCircuitDesc:
          'In the event of black swans or Flash Crashes exceeding the maximum daily drawdown threshold, the system halts all buying and automatically liquidates at-risk positions.',
      },
      portfolio: {
        title: 'Portfolio Performance',
        subtitle: 'Real Backtest v2.0 Results (180 Days) on 20 assets.',
        kpiTitle: 'Global Simulation (180 Days)',
        kpiCapital: 'Initial Capital: $10,000 → Final: $23,962.65',
        kpiRoi: 'Global ROI: +139.63%',
        edgeTitle: 'The Mathematical Edge (Asymmetry)',
        edgeDesc: 'We don\'t need to be right every time. We cut losses fast and let winners run.',
        edgeWin: 'Average Win: +17.92%',
        edgeLoss: 'Average Loss: -4.07%',
        edgeWr: 'Average Win Rate: 33.0%',
        riskTitle: 'Resilience: BZ Alpha vs Buy & Hold',
        riskDesc:
          'Extreme capital protection. While traditional markets suffer devastating drawdowns, the Risk Guardian keeps the account stable.',
        riskDdAlpha: 'Max Drawdown (BZ Alpha): -15.09%',
        riskDdBh: 'Max Drawdown (Buy & Hold): -83.25%',
        tableTitle: 'Fleet Leaderboard (Tiers)',
        thAsset: 'Asset',
        thReturn: 'Return',
        thPf: 'Profit Factor',
        thTier: 'Tier',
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
