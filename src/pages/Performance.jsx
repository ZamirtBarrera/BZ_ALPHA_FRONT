import { useTranslation } from 'react-i18next'
import {
  Trophy,
  PieChart,
  AlertTriangle,
  Award,
  Shield,
  Crosshair,
} from 'lucide-react'

const leaderboardData = [
  { asset: 'FTM-USD', roi: '+694.8%', pf: '8.68', wr: '48.2%', dd: '-27.5%', tier: '1' },
  { asset: 'RNDR-USD', roi: '+166.4%', pf: '5.95', wr: '36.1%', dd: '-24.1%', tier: '1' },
  { asset: 'SOL-USD', roi: '+30.0%', pf: '10.77', wr: '40.0%', dd: '-5.8%', tier: '2' },
  { asset: 'TSLA', roi: '+30.8%', pf: '4.16', wr: '43.5%', dd: '-6.5%', tier: '2' },
  { asset: 'DOGE-USD', roi: '+114.4%', pf: '3.44', wr: '39.3%', dd: '-24.1%', tier: '1' },
  { asset: 'MARA', roi: '+98.0%', pf: '2.62', wr: '32.6%', dd: '-17.8%', tier: '3' },
]

const tierCards = [
  { key: 'tier1', icon: Award, iconColor: 'text-amber-400', label: '60%' },
  { key: 'tier2', icon: Shield, iconColor: 'text-slate-400', label: '30%' },
  { key: 'tier3', icon: Crosshair, iconColor: 'text-orange-400', label: '10%' },
]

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

      {/* Sección 1: Tiers */}
      <section className="flex flex-col gap-6">
        <h2 className="flex items-center gap-2 font-mono text-lg font-medium text-slate-200">
          <PieChart className="h-5 w-5 text-cyan-400" />
          {t('portfolio.tierTitle')}
        </h2>
        <div className="flex flex-col gap-3">
          {tierCards.map(({ key, icon: Icon, iconColor }) => (
            <div
              key={key}
              className="flex items-center gap-4 rounded-lg border border-slate-800 bg-slate-800/40 px-4 py-3"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-700/50 ${iconColor}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <p className="font-mono text-sm text-slate-300">
                {t(`portfolio.${key}`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sección 2: Leaderboard */}
      <section className="flex flex-col gap-4">
        <h2 className="flex items-center gap-2 font-mono text-lg font-medium text-slate-200">
          <Trophy className="h-5 w-5 text-amber-400" />
          {t('portfolio.tableTitle')}
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-800/40">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/80">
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
                  {t('portfolio.thWr')}
                </th>
                <th className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                  {t('portfolio.thDd')}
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
                  className="border-b border-slate-800/50 transition-colors hover:bg-slate-800/50"
                >
                  <td className="px-4 py-3 font-mono font-medium text-cyan-500">
                    {row.asset}
                  </td>
                  <td className="px-4 py-3 font-mono font-semibold text-emerald-400">
                    {row.roi}
                  </td>
                  <td className="px-4 py-3 font-mono text-emerald-400">
                    {row.pf}
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-300">
                    {row.wr}
                  </td>
                  <td className="px-4 py-3 font-mono text-rose-400">
                    {row.dd}
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-400">
                    {row.tier}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sección 3: Riesgo */}
      <section className="border-l-4 border-amber-500 bg-amber-500/10 p-4">
        <div className="mb-2 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-400" aria-hidden />
          <span className="font-mono text-sm font-semibold text-amber-200">
            {t('portfolio.riskTitle')}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-slate-300">
          {t('portfolio.riskDesc')}
        </p>
      </section>
    </div>
  )
}

export default Performance;
