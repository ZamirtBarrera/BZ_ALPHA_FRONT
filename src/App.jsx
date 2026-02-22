import { useState, useEffect } from "react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"
import { Activity, TrendingUp, Target, Percent, AlertCircle } from "lucide-react"
import {
  dashboardData,
  eliteAssets,
  systemLogMessages,
  getEquityCurveData,
} from "./data/mockData"

function App() {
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
      label: "ROI Total",
      value: `+${dashboardData.roiTotal}%`,
      color: "text-emerald-400",
      icon: TrendingUp,
    },
    {
      label: "Profit Factor",
      value: dashboardData.profitFactor,
      sub: dashboardData.profitFactorLabel,
      color: "text-cyan-500",
      icon: Target,
    },
    {
      label: "Win Rate",
      value: `${dashboardData.winRate}%`,
      color: "text-slate-200",
      icon: Percent,
    },
    {
      label: "Drawdown",
      value: `${dashboardData.drawdown}%`,
      color: dashboardData.drawdown > 0 ? "text-rose-500" : "text-slate-400",
      icon: AlertCircle,
    },
  ]

  return (
    <div className="min-h-screen bg-black text-slate-200">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xl font-bold tracking-tight text-cyan-500">
              BZ ALPHA
            </span>
            <span className="flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-sm text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Live
            </span>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-wider text-slate-500 font-mono">
              Capital actual
            </p>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-emerald-400">
              ${dashboardData.capitalTotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Hero — KPIs */}
        <section>
          <h2 className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-3">
            Métricas clave
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k) => (
              <div
                key={k.label}
                className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <k.icon className="h-4 w-4" />
                  <span className="text-xs font-mono">{k.label}</span>
                </div>
                <p className={`font-mono text-xl font-semibold ${k.color}`}>
                  {k.value}
                </p>
                {k.sub && (
                  <p className="text-xs text-slate-500 font-mono mt-0.5">
                    {k.sub}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Performance Chart */}
        <section>
          <h2 className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-3">
            Curva de equity
          </h2>
          <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={equityData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis
                  dataKey="day"
                  stroke="#64748b"
                  tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "JetBrains Mono" }}
                  tickFormatter={(v) => `D${v}`}
                />
                <YAxis
                  stroke="#64748b"
                  tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "JetBrains Mono" }}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    fontFamily: "JetBrains Mono",
                  }}
                  labelStyle={{ color: "#94a3b8" }}
                  formatter={(value) => [`$${value.toLocaleString("en-US", { minimumFractionDigits: 2 })}`, "Equity"]}
                  labelFormatter={(label) => `Día ${label}`}
                />
                <Area
                  type="monotone"
                  dataKey="equity"
                  stroke="#34d399"
                  strokeWidth={2}
                  fill="url(#equityGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Active Positions — The Elite Squad */}
        <section>
          <h2 className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-3 flex items-center gap-2">
            <Activity className="h-4 w-4" />
            The Elite Squad (Tier 1)
          </h2>
          <div className="rounded-lg border border-slate-800 bg-slate-900/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-800/50">
                    <th className="px-4 py-3 text-xs font-mono uppercase tracking-wider text-slate-500">
                      Activo
                    </th>
                    <th className="px-4 py-3 text-xs font-mono uppercase tracking-wider text-slate-500">
                      ROI
                    </th>
                    <th className="px-4 py-3 text-xs font-mono uppercase tracking-wider text-slate-500 hidden sm:table-cell">
                      Config
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {eliteAssets.map((asset) => (
                    <tr
                      key={asset.symbol}
                      className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono font-medium text-cyan-500">
                        {asset.symbol}
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold text-emerald-400">
                        +{asset.roi}%
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-400 hidden sm:table-cell font-mono">
                        {asset.config}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* System Log — Terminal */}
        <section>
          <h2 className="text-xs uppercase tracking-widest text-slate-500 font-mono mb-3">
            System log
          </h2>
          <div className="rounded-lg border border-slate-800 bg-black text-slate-300 font-mono text-sm overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-slate-800 bg-slate-900/80">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-slate-500 ml-2 text-xs">
                {dashboardData.botStatus}
              </span>
            </div>
            <div className="p-4 min-h-[120px] max-h-40 overflow-y-auto">
              {logMessages.length === 0 ? (
                <p className="text-slate-600">Waiting for events...</p>
              ) : (
                logMessages.map((m) => (
                  <p key={m.id} className="text-emerald-400/90 py-0.5">
                    <span className="text-slate-500">&gt;</span> {m.text}
                  </p>
                ))
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
