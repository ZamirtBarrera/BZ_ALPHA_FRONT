import { useTranslation } from 'react-i18next'
import {
  Cpu,
  FastForward,
  ShieldCheck,
  Brain,
  Scale,
  Filter,
  Globe,
  Code,
  ShieldAlert,
} from 'lucide-react'

const mlopsSteps = [
  'technology.step1',
  'technology.step2',
  'technology.step3',
  'technology.step4',
  'technology.step5',
  'technology.step6',
]

const quantCards = [
  {
    key: 'model',
    icon: Brain,
    iconColor: 'text-cyan-400',
    titleKey: 'technology.modelTitle',
    descKey: 'technology.modelDesc',
    impactKey: 'technology.impactModel',
  },
  {
    key: 'loss',
    icon: Scale,
    iconColor: 'text-rose-300',
    titleKey: 'technology.lossTitle',
    descKey: 'technology.lossDesc',
    impactKey: 'technology.impactLoss',
  },
  {
    key: 'rfe',
    icon: Filter,
    iconColor: 'text-cyan-400',
    titleKey: 'technology.rfeTitle',
    descKey: 'technology.rfeDesc',
    impactKey: 'technology.impactRfe',
  },
  {
    key: 'wfa',
    icon: FastForward,
    iconColor: 'text-emerald-300',
    titleKey: 'technology.wfaTitle',
    descKey: 'technology.wfaDesc',
    impactKey: 'technology.impactWfa',
  },
  {
    key: 'optuna',
    icon: Cpu,
    iconColor: 'text-emerald-300',
    titleKey: 'technology.optunaTitle',
    descKey: 'technology.optunaDesc',
    impactKey: 'technology.impactOptuna',
  },
  {
    key: 'tsl',
    icon: ShieldCheck,
    iconColor: 'text-amber-200',
    titleKey: 'technology.tslTitle',
    descKey: 'technology.tslDesc',
    impactKey: 'technology.impactTsl',
  },
]

function Technology() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col space-y-16">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="font-mono text-3xl font-semibold tracking-tight text-slate-200 sm:text-4xl">
          {t('technology.title')}
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          {t('technology.subtitle')}
        </p>
      </header>

      {/* Bloque 1: Pipeline MLOps — Línea de tiempo vertical */}
      <section className="flex flex-col gap-0">
        <h2 className="mb-4 font-mono text-lg font-medium text-slate-200">
          {t('technology.mlopsTitle')}
        </h2>
        <p className="mb-6 max-w-2xl text-sm text-slate-400">
          {t('technology.mlopsDesc')}
        </p>
        <div className="relative flex flex-col pl-6">
          <div
            className="absolute left-0 top-2 bottom-2 w-px -translate-x-px border-l-2 border-slate-700"
            aria-hidden
          />
          {mlopsSteps.map((stepKey, index) => (
            <div
              key={stepKey}
              className="relative flex items-start gap-4 pb-8 last:pb-0"
            >
              <span
                className="absolute left-0 flex h-4 w-4 -translate-x-[calc(1.5rem+3px)] shrink-0 rounded-full border-2 border-cyan-400 bg-slate-900/40 backdrop-blur-sm"
                aria-hidden
              />
              <p className="font-mono text-sm text-slate-300">
                {t(stepKey)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bloque 2: Cerebro Cuantitativo — Grid 6 tarjetas */}
      <section className="flex flex-col gap-4">
        <h2 className="font-mono text-lg font-medium text-slate-200">
          {t('technology.quantTitle')}
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {quantCards.map(({ key, icon: Icon, iconColor, titleKey, descKey, impactKey }) => (
            <article
              key={key}
              className="rounded-lg border border-slate-700/30 bg-slate-900/40 p-5 backdrop-blur-md transition-colors hover:border-slate-700/50 hover:bg-slate-900/50"
            >
              <div className="mb-3 flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/50 ${iconColor}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-mono text-base font-semibold text-slate-200">
                  {t(titleKey)}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                {t(descKey)}
              </p>
              <div className="mt-4 border-t border-slate-700/50 pt-4">
                <p className="text-xs font-semibold text-emerald-300">
                  {t(impactKey)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bloque 3: Motor Híbrido + Código — 2 columnas */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Columna Izquierda: Motor de Ejecución Híbrido */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/50 text-cyan-400">
              <Globe className="h-5 w-5" />
            </span>
            <h2 className="font-mono text-lg font-medium text-slate-200">
              {t('technology.hybridTitle')}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            {t('technology.hybridDesc')}
          </p>
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-slate-700/30 bg-slate-900/40 p-3 backdrop-blur-md">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" aria-hidden />
            <p className="text-xs font-medium text-slate-300">
              {t('technology.hybridFriction')}
            </p>
          </div>
        </div>

        {/* Columna Derecha: Bloque de código Python */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 font-mono text-sm font-medium text-slate-300">
            <Code className="h-4 w-4 text-slate-500" />
            {t('technology.codeTitle')}
          </div>
          <div className="overflow-x-auto rounded-lg border border-slate-700/30 bg-slate-950/80 px-4 py-4 font-mono text-sm backdrop-blur-sm">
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
        </div>
      </section>
    </div>
  )
}

export default Technology
