import { useTranslation } from 'react-i18next'

function Technology() {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <h1 className="font-mono text-2xl font-semibold text-slate-200 md:text-3xl">
        {t('pages.technology')}
      </h1>
    </div>
  )
}

export default Technology
