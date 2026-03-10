import { useTranslation } from 'react-i18next'
import {
  Target,
  ShieldCheck,
  Trophy,
  DollarSign,
} from 'lucide-react'

const leaderboardData = [
  { asset: 'FTM-USD', roi: '+719.2%', pf: '8.38', tier: '1 (Elite)' },
  { asset: 'RNDR-USD', roi: '+166.4%', pf: '5.95', tier: '1 (Elite)' },
  { asset: 'MARA', roi: '+141.3%', pf: '3.41', tier: '3 (Speculative)' },
  { asset: 'DOGE-USD', roi: '+126.2%', pf: '3.75', tier: '2 (Strong)' },
  { asset: 'BNB-USD', roi: '+87.3%', pf: '4.98', tier: '1 (Elite)' },
  { asset: 'MATIC-USD', roi: '+86.7%', pf: '4.81', tier: '1 (Elite)' },
  { asset: 'AVAX-USD', roi: '+67.9%', pf: '2.08', tier: '3 (Speculative)' },
  { asset: 'MSTR', roi: '+52.5%', pf: '2.82', tier: '3 (Speculative)' },
  { asset: 'NVDA', roi: '+37.1%', pf: '2.42', tier: '2 (Strong)' },
  { asset: 'INJ-USD', roi: '+35.9%', pf: '1.88', tier: '2 (Strong)' },
  { asset: 'TSLA', roi: '+30.7%', pf: '4.09', tier: '2 (Strong)' },
  { asset: 'BTC-USD', roi: '+30.2%', pf: '2.77', tier: '2 (Strong)' },
  { asset: 'SOL-USD', roi: '+29.1%', pf: '5.44', tier: '1 (Elite)' },
  { asset: 'LTC-USD', roi: '+19.7%', pf: '2.45', tier: '3 (Speculative)' },
  { asset: 'NEAR-USD', roi: '+18.0%', pf: '2.16', tier: '3 (Speculative)' },
]

function getTierColor(tier) {
  if (tier.startsWith('1')) return 'text-amber-200'
  if (tier.startsWith('2')) return 'text-slate-300'
  if (tier.startsWith('3')) return 'text-orange-300'
  return 'text-slate-300'
}

function Performance() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col space-y-16">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="font-mono text-3xl font-semibold tracking-tight text-slate-200 sm:text-4xl">
          {t('portfolio.title')}
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          {t('portfolio.subtitle')}
        </p>
      </header>

      {/* Sección 1: KPIs Globales */}
      <section className="rounded-xl border border-teal-500/20 bg-teal-950/30 p-6 backdrop-blur-sm">
        <div className="mb-4 flex items-center gap-2 font-mono text-sm font-medium text-teal-300">
          <DollarSign className="h-5 w-5" aria-hidden />
          {t('portfolio.kpiTitle')}
        </div>
        <p className="mb-2 font-mono text-lg text-slate-300 sm:text-xl">
          {t('portfolio.kpiCapital')}
        </p>
        <p className="font-mono text-3xl font-bold text-teal-300 sm:text-4xl">
          {t('portfolio.kpiRoi')}
        </p>
      </section>

      {/* Sección 2: Grid 2 columnas — Asimetría y Riesgo */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Columna Izquierda: Asimetría */}
        <div className="rounded-xl border border-slate-800/50 bg-slate-900/40 p-6 backdrop-blur-md transition-colors hover:border-slate-700/30">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/50 text-teal-300">
              <Target className="h-5 w-5" />
            </span>
            <h2 className="font-mono text-lg font-medium text-slate-200">
              {t('portfolio.edgeTitle')}
            </h2>
          </div>
          <p className="mb-5 text-sm leading-relaxed text-slate-400">
            {t('portfolio.edgeDesc')}
          </p>
          <div className="flex flex-col gap-2">
            <p className="font-mono text-sm font-semibold text-teal-300">
              {t('portfolio.edgeWin')}
            </p>
            <p className="font-mono text-sm font-semibold text-rose-300">
              {t('portfolio.edgeLoss')}
            </p>
            <p className="font-mono text-sm text-slate-400">
              {t('portfolio.edgeWr')}
            </p>
          </div>
        </div>

        {/* Columna Derecha: Riesgo */}
        <div className="rounded-xl border border-slate-800/50 bg-slate-900/40 p-6 backdrop-blur-md transition-colors hover:border-slate-700/30">
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/50 text-teal-300">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 className="font-mono text-lg font-medium text-slate-200">
              {t('portfolio.riskTitle')}
            </h2>
          </div>
          <p className="mb-5 text-sm leading-relaxed text-slate-400">
            {t('portfolio.riskDesc')}
          </p>
          <div className="flex flex-col gap-2">
<p className="font-mono text-sm font-semibold text-amber-200">
            {t('portfolio.riskDdAlpha')}
          </p>
          <p className="font-mono text-sm font-semibold text-rose-300">
              {t('portfolio.riskDdBh')}
            </p>
          </div>
        </div>
      </section>

      {/* Sección 3: Leaderboard */}
      <section className="flex flex-col gap-4">
        <h2 className="flex items-center gap-2 font-mono text-lg font-medium text-slate-200">
          <Trophy className="h-5 w-5 text-amber-200" />
          {t('portfolio.tableTitle')}
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-800/50 bg-slate-900/40 backdrop-blur-md">
          <div className="max-h-[400px] overflow-y-auto rounded-lg border border-slate-800/50 custom-scrollbar">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead className="sticky top-0 z-10 bg-slate-950 shadow-md">
                <tr className="border-b border-slate-700/50 bg-slate-950">
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                    {t('portfolio.thAsset')}
                  </th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                    {t('portfolio.thReturn')}
                  </th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                    {t('portfolio.thPf')}
                  </th>
                  <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                    {t('portfolio.thTier')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {leaderboardData.map((row) => (
                  <tr
                    key={row.asset}
                    className="border-b border-slate-800/50 transition-colors hover:bg-slate-900/40"
                  >
                    <td className="px-4 py-3 font-mono font-medium text-teal-400">
                      {row.asset}
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-teal-300">
                      {row.roi}
                    </td>
                    <td className="px-4 py-3 font-mono text-teal-300">
                      {row.pf}
                    </td>
                    <td className={`px-4 py-3 font-mono font-medium ${getTierColor(row.tier)}`}>
                      {row.tier}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Performance;
