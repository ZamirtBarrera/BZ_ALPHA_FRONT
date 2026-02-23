/**
 * Mock data alineado con el backend real — BZ ALPHA Dashboard
 */

export const dashboardData = {
  capitalTotal: 23953.59,
  roiTotal: 139.54,
  profitFactor: 5.83,
  profitFactorLabel: "Best Class",
  winRate: 36.5,
  drawdown: 0, // Puedes añadir valor si el backend lo envía
  botStatus: "ONLINE - Scanning Markets...",
}

export const eliteAssets = [
  {
    symbol: "RNDR-USD",
    roi: 166.4,
    config: "100 Trials - Deep Learning",
    tier: 1,
  },
  {
    symbol: "FTM-USD",
    roi: 719.2,
    config: "50 Trials - High Velocity",
    tier: 1,
  },
  {
    symbol: "MARA",
    roi: 141.3,
    config: "50 Trials - Aggressive",
    tier: 1,
  },
]

/** Historial de operaciones simuladas del bot */
export const tradeHistory = [
  { id: 'TRD-001', asset: 'FTM-USD', type: 'LONG', entryDate: '2026-02-15', exitDate: '2026-02-21', pnlPercentage: 719.2, status: 'CLOSED' },
  { id: 'TRD-002', asset: 'RNDR-USD', type: 'LONG', entryDate: '2026-02-16', exitDate: '2026-02-21', pnlPercentage: 166.4, status: 'CLOSED' },
  { id: 'TRD-003', asset: 'MARA', type: 'SHORT', entryDate: '2026-02-17', exitDate: '2026-02-20', pnlPercentage: 45.1, status: 'CLOSED' },
  { id: 'TRD-004', asset: 'ETH-USD', type: 'LONG', entryDate: '2026-02-18', exitDate: '2026-02-21', pnlPercentage: 12.5, status: 'CLOSED' },
  { id: 'TRD-005', asset: 'RNDR-USD', type: 'SHORT', entryDate: '2026-02-18', exitDate: '2026-02-19', pnlPercentage: -3.2, status: 'CLOSED' },
  { id: 'TRD-006', asset: 'FTM-USD', type: 'LONG', entryDate: '2026-02-19', exitDate: '2026-02-21', pnlPercentage: 28.7, status: 'CLOSED' },
  { id: 'TRD-007', asset: 'MARA', type: 'LONG', entryDate: '2026-02-20', exitDate: '2026-02-21', pnlPercentage: -1.8, status: 'CLOSED' },
  { id: 'TRD-008', asset: 'ETH-USD', type: 'SHORT', entryDate: '2026-02-19', exitDate: '2026-02-21', pnlPercentage: 8.4, status: 'CLOSED' },
]

/** Mensajes del system log (terminal) */
export const systemLogMessages = [
  "Optimizing RNDR... Done",
  "Checking MARA signals...",
  "FTM-USD volatility scan complete",
  "Portfolio rebalance suggested",
  "RNDR-USD position updated",
  "MARA entry signal validated",
]

/**
 * Datos para la curva de equity (crecimiento exponencial simulado).
 * Genera puntos desde capital inicial hasta capital actual.
 */
export function getEquityCurveData() {
  const initialCapital = 10000
  const finalCapital = dashboardData.capitalTotal
  const points = 60
  const data = []
  for (let i = 0; i <= points; i++) {
    const t = i / points
    const value = initialCapital * Math.pow(finalCapital / initialCapital, t)
    data.push({
      day: i,
      equity: Math.round(value * 100) / 100,
    })
  }
  return data
}
