import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUp, ArrowDown } from 'lucide-react'
import { tradeHistory } from '../data/mockData'

const FILTER_ALL = 'all'
const FILTER_WINNERS = 'winners'
const FILTER_LOSERS = 'losers'

function History() {
  const { t } = useTranslation()
  const [filter, setFilter] = useState(FILTER_ALL)

  const filteredTrades = useMemo(() => {
    if (filter === FILTER_WINNERS) {
      return tradeHistory.filter((trade) => trade.pnlPercentage > 0)
    }
    if (filter === FILTER_LOSERS) {
      return tradeHistory.filter((trade) => trade.pnlPercentage < 0)
    }
    return tradeHistory
  }, [filter])

  const formatDate = (dateStr) => {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString(undefined, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="flex flex-col space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="font-mono text-3xl font-semibold tracking-tight text-slate-200 sm:text-4xl">
          {t('history.title')}
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          {t('history.subtitle')}
        </p>
      </header>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter(FILTER_ALL)}
          className={`rounded-lg border px-4 py-2 font-mono text-sm transition-colors ${
            filter === FILTER_ALL
              ? 'border-emerald-500/30 bg-emerald-950/30 text-emerald-300 backdrop-blur-md'
              : 'border-slate-700/30 text-slate-400 hover:border-slate-600/50 hover:text-slate-200'
          }`}
        >
          {t('history.filterAll')}
        </button>
        <button
          type="button"
          onClick={() => setFilter(FILTER_WINNERS)}
          className={`rounded-lg border px-4 py-2 font-mono text-sm transition-colors ${
            filter === FILTER_WINNERS
              ? 'border-emerald-500/30 bg-emerald-950/30 text-emerald-300 backdrop-blur-md'
              : 'border-slate-700/30 text-slate-400 hover:border-slate-600/50 hover:text-slate-200'
          }`}
        >
          {t('history.filterWinners')}
        </button>
        <button
          type="button"
          onClick={() => setFilter(FILTER_LOSERS)}
          className={`rounded-lg border px-4 py-2 font-mono text-sm transition-colors ${
            filter === FILTER_LOSERS
              ? 'border-rose-400/30 bg-rose-950/20 text-rose-300 backdrop-blur-md'
              : 'border-slate-700/30 text-slate-400 hover:border-slate-600/50 hover:text-slate-200'
          }`}
        >
          {t('history.filterLosers')}
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-800/50 bg-slate-900/40 backdrop-blur-md">
        <table className="w-full min-w-[640px] text-left text-sm text-slate-400">
          <thead>
            <tr className="border-b border-slate-800/50 bg-slate-900/40 backdrop-blur-md">
              <th className="whitespace-nowrap px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-200">
                {t('history.colTradeId')}
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-200">
                {t('history.colAsset')}
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-200">
                {t('history.colType')}
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-200">
                {t('history.colEntry')}
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-200">
                {t('history.colExit')}
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-200">
                {t('history.colPnl')}
              </th>
              <th className="whitespace-nowrap px-4 py-3 font-mono text-xs uppercase tracking-wider text-slate-200">
                {t('history.statusClosed')}
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTrades.map((trade) => (
              <tr
                key={trade.id}
                className="border-b border-slate-800/50 transition-colors hover:bg-slate-900/30"
              >
                <td className="whitespace-nowrap px-4 py-3 font-mono text-slate-300">
                  {trade.id}
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-mono font-medium text-cyan-500">
                  {trade.asset}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    {trade.type === 'LONG' ? (
                      <ArrowUp className="h-4 w-4 text-emerald-300" />
                    ) : (
                      <ArrowDown className="h-4 w-4 text-rose-300" />
                    )}
                    {trade.type}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-mono text-slate-400">
                  {formatDate(trade.entryDate)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-mono text-slate-400">
                  {formatDate(trade.exitDate)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold">
                  <span
                    className={
                      trade.pnlPercentage >= 0
                        ? 'text-emerald-300'
                        : 'text-rose-400'
                    }
                  >
                    {trade.pnlPercentage >= 0 ? '+' : ''}
                    {trade.pnlPercentage}%
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 font-mono text-slate-500">
                  {t('history.statusClosed')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default History
