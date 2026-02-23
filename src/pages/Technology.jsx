import { useTranslation } from 'react-i18next'
import { Brain, Cpu, ShieldCheck } from 'lucide-react'

const pillars = [
  {
    key: 'model',
    icon: Brain,
    iconColor: 'text-cyan-400',
    titleKey: 'technology.modelTitle',
    descKey: 'technology.modelDesc',
  },
  {
    key: 'optuna',
    icon: Cpu,
    iconColor: 'text-emerald-400',
    titleKey: 'technology.optunaTitle',
    descKey: 'technology.optunaDesc',
  },
  {
    key: 'risk',
    icon: ShieldCheck,
    iconColor: 'text-emerald-400',
    titleKey: 'technology.riskTitle',
    descKey: 'technology.riskDesc',
  },
]

function Technology() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col space-y-8">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="font-mono text-3xl font-semibold tracking-tight text-slate-200 sm:text-4xl">
          {t('technology.title')}
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          {t('technology.subtitle')}
        </p>
      </header>

      {/* Grid de Pilares */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {pillars.map(({ key, icon: Icon, iconColor, titleKey, descKey }) => (
          <article
            key={key}
            className="rounded-lg border border-slate-700 bg-slate-800/40 p-5 transition-colors hover:border-slate-600 hover:bg-slate-800/60"
          >
            <div className="mb-3 flex items-center gap-3">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-lg bg-slate-700/50 ${iconColor}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="font-mono text-base font-semibold text-slate-200">
                {t(titleKey)}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {t(descKey)}
            </p>
          </article>
        ))}
      </section>

      {/* Sección de Código (Mockup) */}
      <section className="flex flex-col gap-3">
        <h2 className="font-mono text-sm font-medium text-slate-300">
          {t('technology.codeTitle')}
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-700 bg-black/80 px-4 py-4 font-mono text-sm">
          <pre className="text-slate-300">
            <code>
              <span className="text-rose-400">def</span>{' '}
              <span className="text-cyan-400">get_optuna_trials</span>
              <span className="text-slate-400">(</span>
              <span className="text-amber-300">asset_ticker</span>
              <span className="text-slate-400">):</span>
              {'\n'}
              {'    '}
              <span className="text-slate-500"># Dynamic hyperparameter allocation</span>
              {'\n'}
              {'    '}
              <span className="text-amber-300">ASSET_CONFIG</span>
              <span className="text-slate-400"> = </span>
              <span className="text-slate-400">{'{'}</span>
              {'\n'}
              {'        '}
              <span className="text-emerald-400">&apos;RNDR-USD&apos;</span>
              <span className="text-slate-400">: </span>
              <span className="text-amber-200">100</span>
              <span className="text-slate-500">, # Deep learning required</span>
              {'\n'}
              {'        '}
              <span className="text-emerald-400">&apos;MARA&apos;</span>
              <span className="text-slate-400">: </span>
              <span className="text-amber-200">50</span>
              <span className="text-slate-500">,      # Aggressive profile</span>
              {'\n'}
              {'        '}
              <span className="text-emerald-400">&apos;DEFAULT&apos;</span>
              <span className="text-slate-400">: </span>
              <span className="text-amber-200">50</span>
              {'\n'}
              {'    '}
              <span className="text-slate-400">{'}'}</span>
              {'\n'}
              {'    '}
              <span className="text-rose-400">return</span>{' '}
              <span className="text-amber-300">ASSET_CONFIG</span>
              <span className="text-slate-400">.</span>
              <span className="text-cyan-400">get</span>
              <span className="text-slate-400">(</span>
              <span className="text-amber-300">asset_ticker</span>
              <span className="text-slate-400">, </span>
              <span className="text-amber-300">ASSET_CONFIG</span>
              <span className="text-slate-400">[</span>
              <span className="text-emerald-400">&apos;DEFAULT&apos;</span>
              <span className="text-slate-400">])</span>
            </code>
          </pre>
        </div>
      </section>
    </div>
  )
}

export default Technology
