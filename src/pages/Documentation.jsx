import { useTranslation } from 'react-i18next'
import { LineChart, ArrowRight, Rocket } from 'lucide-react'

function Documentation() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col space-y-10">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="font-mono text-3xl font-semibold tracking-tight text-slate-200 sm:text-4xl">
          {t('documentation.title')}
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          {t('documentation.subtitle')}
        </p>
      </header>

      {/* Sección 1: Indicadores Técnicos */}
      <section className="border-t border-slate-800 pt-8">
        <h2 className="mb-3 font-mono text-lg font-medium text-slate-200">
          {t('documentation.secIndicators')}
        </h2>
        <p className="mb-4 text-sm leading-relaxed text-slate-400">
          {t('documentation.indDesc')}
        </p>
        <ul className="flex flex-col gap-3">
          {['indList1', 'indList2', 'indList3'].map((key) => (
            <li
              key={key}
              className="flex items-start gap-3 text-sm text-slate-400"
            >
              <span className="mt-0.5 shrink-0 text-cyan-400">
                <LineChart className="h-4 w-4" />
              </span>
              <span className="leading-relaxed">{t(`documentation.${key}`)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Sección 2: Arquitectura del Sistema */}
      <section className="border-t border-slate-800 pt-8">
        <h2 className="mb-3 font-mono text-lg font-medium text-slate-200">
          {t('documentation.secArch')}
        </h2>
        <p className="mb-5 text-sm leading-relaxed text-slate-400">
          {t('documentation.archDesc')}
        </p>
        <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
          <div className="flex-1 rounded-lg border border-slate-700 bg-slate-800/40 p-4">
            <p className="font-mono text-sm leading-relaxed text-slate-300">
              {t('documentation.archAWS')}
            </p>
          </div>
          <span className="shrink-0 text-slate-500 sm:px-2">
            <ArrowRight className="h-5 w-5" aria-hidden />
          </span>
          <div className="flex-1 rounded-lg border border-slate-700 bg-slate-800/40 p-4">
            <p className="font-mono text-sm leading-relaxed text-slate-300">
              {t('documentation.archFront')}
            </p>
          </div>
        </div>
      </section>

      {/* Sección 3: Hoja de Ruta */}
      <section className="border-t border-slate-800 border-l-4 border-l-cyan-400 bg-slate-800/30 pl-5 pt-8 md:pl-6">
        <div className="mb-3 flex items-center gap-2">
          <Rocket className="h-5 w-5 text-cyan-400" aria-hidden />
          <h2 className="font-mono text-lg font-medium text-slate-200">
            {t('documentation.secRoadmap')}
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-slate-400">
          {t('documentation.roadmapDesc')}
        </p>
      </section>
    </div>
  )
}

export default Documentation
