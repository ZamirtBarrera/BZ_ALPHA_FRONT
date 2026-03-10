import { useTranslation } from 'react-i18next'
import {
  TrendingUp,
  Zap,
  Wind,
  BarChart2,
  ShieldAlert,
  Award,
  Shield,
  Crosshair,
  Server,
  Globe,
  Monitor,
  Database,
  MessageCircle,
  BrainCircuit,
  Lock,
  AlertOctagon,
} from 'lucide-react'

const dataCategories = [
  { key: 'catTrend', icon: TrendingUp, iconColor: 'text-cyan-400' },
  { key: 'catMomentum', icon: Zap, iconColor: 'text-amber-200' },
  { key: 'catVol', icon: Wind, iconColor: 'text-rose-300' },
  { key: 'catVolume', icon: BarChart2, iconColor: 'text-emerald-300' },
]

const tierCards = [
  { key: 'tier1', icon: Award, iconColor: 'text-amber-200' },
  { key: 'tier2', icon: Shield, iconColor: 'text-slate-400' },
  { key: 'tier3', icon: Crosshair, iconColor: 'text-orange-400' },
]

const archNodes = [
  { key: 'archAws', icon: Server, iconColor: 'text-slate-300' },
  { key: 'archBroker', icon: Globe, iconColor: 'text-slate-300' },
  { key: 'archReact', icon: Monitor, iconColor: 'text-slate-300' },
  { key: 'archCache', icon: Database, iconColor: 'text-cyan-400' },
  { key: 'archTelegram', icon: MessageCircle, iconColor: 'text-blue-400' },
]

function Documentation() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col space-y-16">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="font-mono text-3xl font-semibold tracking-tight text-slate-200 sm:text-4xl">
          {t('documentation.title')}
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          {t('documentation.subtitle')}
        </p>
      </header>

      {/* Sección 1: Tensor de Datos */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="mb-2 font-mono text-lg font-medium text-slate-200">
            {t('documentation.sec1Title')}
          </h2>
          <p className="text-sm text-slate-400">
            {t('documentation.sec1Desc')}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {dataCategories.map(({ key, icon: Icon, iconColor }) => (
            <div
              key={key}
              className="flex items-start gap-3 rounded-lg border border-slate-800/50 bg-slate-900/40 p-4 backdrop-blur-md"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/50 ${iconColor}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <p className="font-mono text-sm text-slate-300">
                {t(`documentation.${key}`)}
              </p>
            </div>
          ))}
        </div>
        <div className="border-l-4 border-rose-400/50 bg-rose-950/20 p-4 backdrop-blur-sm">
          <div className="mb-2 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-rose-300" aria-hidden />
            <span className="font-mono text-sm font-semibold text-rose-200">
              {t('documentation.adxGate')}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {t('documentation.adxDesc')}
          </p>
        </div>
      </section>

      {/* Sección 2: Gestión de Capital */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="mb-2 font-mono text-lg font-medium text-slate-200">
            {t('documentation.sec2Title')}
          </h2>
          <p className="text-sm text-slate-400">
            {t('documentation.sec2Desc')}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          {tierCards.map(({ key, icon: Icon, iconColor }) => (
            <div
              key={key}
              className="flex items-center gap-4 rounded-lg border border-slate-800/50 bg-slate-900/40 px-4 py-3 backdrop-blur-md"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/50 ${iconColor}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <p className="font-mono text-sm text-slate-300">
                {t(`documentation.${key}`)}
              </p>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-emerald-500/20 bg-slate-900/40 p-4 backdrop-blur-md">
          <h3 className="mb-2 font-mono text-sm font-semibold text-emerald-300">
            {t('documentation.smartScale')}
          </h3>
          <p className="text-sm leading-relaxed text-slate-400">
            {t('documentation.scaleDesc')}
          </p>
        </div>
      </section>

      {/* Sección 3: Arquitectura y Telemetría */}
      <section className="flex flex-col gap-6">
        <div>
          <h2 className="mb-2 font-mono text-lg font-medium text-slate-200">
            {t('documentation.sec3Title')}
          </h2>
          <p className="text-sm text-slate-400">
            {t('documentation.sec3Desc')}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {archNodes.map(({ key, icon: Icon, iconColor }) => (
            <div
              key={key}
              className="rounded-lg border border-slate-800/50 bg-slate-900/40 p-4 backdrop-blur-md transition-colors hover:border-slate-700/30"
            >
              <div className="mb-3 flex items-center gap-2">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-700/50 ${iconColor}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="font-mono text-sm leading-relaxed text-slate-300">
                {t(`documentation.${key}`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sección 4: Seguridad y Gestión de Crisis */}
      <section className="border-t border-slate-800/50 pt-16">
        <div className="mb-6">
          <h2 className="mb-2 font-mono text-lg font-medium text-slate-200">
            {t('documentation.sec4Title')}
          </h2>
          <p className="text-sm text-slate-400">
            {t('documentation.sec4Desc')}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-800/50 bg-slate-900/40 p-4 backdrop-blur-md transition-colors hover:border-slate-700/30">
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/50 text-indigo-300">
                <BrainCircuit className="h-5 w-5" />
              </span>
              <h3 className="font-mono text-sm font-semibold text-slate-200">
                {t('documentation.secHybrid')}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {t('documentation.secHybridDesc')}
            </p>
          </div>
          <div className="rounded-lg border border-slate-800/50 bg-slate-900/40 p-4 backdrop-blur-md transition-colors hover:border-slate-700/30">
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/50 text-emerald-300">
                <Lock className="h-5 w-5" />
              </span>
              <h3 className="font-mono text-sm font-semibold text-slate-200">
                {t('documentation.secNonCustodial')}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {t('documentation.secNonCustodialDesc')}
            </p>
          </div>
          <div className="rounded-lg border border-rose-400/30 bg-rose-950/20 p-4 backdrop-blur-sm transition-colors hover:border-rose-400/50">
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800/50 text-rose-400">
                <AlertOctagon className="h-5 w-5" />
              </span>
              <h3 className="font-mono text-sm font-semibold text-slate-200">
                {t('documentation.secCircuit')}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {t('documentation.secCircuitDesc')}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Documentation 