import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { Activity, TrendingUp, Target, Percent, AlertCircle } from 'lucide-react'
import {
  dashboardData,
  eliteAssets,
  systemLogMessages,
  getEquityCurveData,
} from '../data/mockData'

const kpiIcons = {
  roi: TrendingUp,
  profitFactor: Target,
  winRate: Percent,
  drawdown: AlertCircle,
}

function Dashboard() {
  const { t } = useTranslation()
  const [logMessages, setLogMessages] = useState([])
  const equityData = getEquityCurveData()

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i < systemLogMessages.length) {
        setLogMessages((prev) => [
          ...prev.slice(-7),
          { id: Date.now(), text: systemLogMessages[i] },
        ])
        i++
      } else {
        i = 0
      }
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const kpis = [
    {
      key: 'roi',
      labelKey: 'dashboard.roiTotal',
      value: `+${dashboardData.roiTotal}%`,
      color: 'text-emerald-400',
    },
    {
      key: 'profitFactor',
      labelKey: 'dashboard.profitFactor',
      value: dashboardData.profitFactor,
      sub: dashboardData.profitFactorLabel ? t('dashboard.bestClass') : null,
      color: 'text-cyan-500',
    },
    {
      key: 'winRate',
      labelKey: 'dashboard.winRate',
      value: `${dashboardData.winRate}%`,
      color: 'text-slate-200',
    },
    {
      key: 'drawdown',
      labelKey: 'dashboard.maxDrawdown',
      value: `${dashboardData.drawdown}%`,
      color:
        dashboardData.drawdown > 0 ? 'text-rose-500' : 'text-slate-400',
    },
  ]

  return (
    <div className="flex flex-col space-y-6">
      {/* Hero Section */}
      <section className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
              {t('dashboard.capitalTotal')}
            </p>
            <span className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-sm text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {t('dashboard.live')}
            </span>
          </div>
          <p className="font-mono text-4xl font-semibold tracking-tight text-emerald-400 sm:text-5xl lg:text-6xl">
            $
            {dashboardData.capitalTotal.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
            {t('dashboard.heroText')}
          </p>
        </div>
      </section>

      {/* KPI Grid */}
      <section>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => {
            const Icon = kpiIcons[kpi.key]
            return (
              <div
                key={kpi.key}
                className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 transition-colors hover:border-slate-700"
              >
                <div className="mb-1 flex items-center gap-2 text-slate-500">
                  <Icon className="h-4 w-4" />
                  <span className="font-mono text-xs">
                    {t(kpi.labelKey)}
                  </span>
                </div>
                <p className={`font-mono text-xl font-semibold ${kpi.color}`}>
                  {kpi.value}
                </p>
                {kpi.sub && (
                  <p className="mt-0.5 font-mono text-xs text-slate-500">
                    {kpi.sub}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Equity Curve Chart */}
      <section>
        <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-500">
          {t('dashboard.equityCurve')}
        </h2>
        <div className="h-72 rounded-lg border border-slate-800 bg-slate-900/50 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={equityData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="dashboardEquityGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#34d399"
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="100%"
                    stopColor="#34d399"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#334155"
              />
              <XAxis
                dataKey="day"
                stroke="#64748b"
                tick={{
                  fill: '#94a3b8',
                  fontSize: 11,
                  fontFamily: 'JetBrains Mono',
                }}
                tickFormatter={(v) => `D${v}`}
              />
              <YAxis
                stroke="#64748b"
                tick={{
                  fill: '#94a3b8',
                  fontSize: 11,
                  fontFamily: 'JetBrains Mono',
                }}
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  fontFamily: 'JetBrains Mono',
                }}
                labelStyle={{ color: '#94a3b8' }}
                formatter={(value) => [
                  `$${Number(value).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                  })}`,
                  t('dashboard.equityLabel'),
                ]}
                labelFormatter={(label) => `${t('dashboard.dayLabel')} ${label}`}
              />
              <Area
                type="monotone"
                dataKey="equity"
                stroke="#34d399"
                strokeWidth={2}
                fill="url(#dashboardEquityGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Bottom: Elite Squad + System Log */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Elite Squad Table */}
        <div className="flex flex-col">
          <h2 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-500">
            <Activity className="h-4 w-4" />
            {t('dashboard.eliteSquad')}
          </h2>
          <div className="flex-1 overflow-hidden rounded-lg border border-slate-800 bg-slate-900/50">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-800/50">
                    <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-500">
                      {t('dashboard.asset')}
                    </th>
                    <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-500">
                      {t('dashboard.roi')}
                    </th>
                    <th className="hidden px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-500 sm:table-cell">
                      {t('dashboard.config')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {eliteAssets.map((asset) => (
                    <tr
                      key={asset.symbol}
                      className="border-b border-slate-800/50 transition-colors hover:bg-slate-800/30"
                    >
                      <td className="px-4 py-3 font-mono font-medium text-cyan-500">
                        {asset.symbol}
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold text-emerald-400">
                        +{asset.roi}%
                      </td>
                      <td className="hidden px-4 py-3 font-mono text-sm text-slate-400 sm:table-cell">
                        {asset.config}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* System Log */}
        <div className="flex flex-col">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-slate-500">
            {t('dashboard.systemLog')}
          </h2>
          <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-slate-800 bg-black font-mono text-sm text-slate-300">
            <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="ml-2 text-xs text-slate-500">
                {t('dashboard.botStatus')}
              </span>
            </div>
            <div className="max-h-40 min-h-[120px] flex-1 overflow-y-auto p-4">
              {logMessages.length === 0 ? (
                <p className="text-slate-600">
                  {t('dashboard.waitingEvents')}
                </p>
              ) : (
                logMessages.map((m) => (
                  <p
                    key={m.id}
                    className="py-0.5 text-emerald-400/90"
                  >
                    <span className="text-slate-500">[SYS]</span> {m.text}
                  </p>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
