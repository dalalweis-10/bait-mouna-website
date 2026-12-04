import { useGrandmothers } from '../../hooks/useGrandmothers'
import { useMemo, useState } from 'react'
import GrandmothersIntro from './components/GrandmothersIntro/GrandmothersIntro'
import GrandmothersToolbar from './components/GrandmothersToolbar/GrandmothersToolbar'
import GrandmothersGrid from './components/GrandmothersGrid/GrandmothersGrid'

export default function GrandmothersPages({ grandmothers: providedGrandmothers }) {
  const hasProvidedGrandmothers = Array.isArray(providedGrandmothers)
  const { data, loading, error, retry } = useGrandmothers({
    enabled: !hasProvidedGrandmothers,
  })
  const grandmothers = hasProvidedGrandmothers ? providedGrandmothers : data
  const [search, setSearch] = useState('')

  const visibleGrandmothers = useMemo(() => {
    const query = search.trim()
    return query ? grandmothers.filter((g) => g.name.includes(query)) : grandmothers
  }, [grandmothers, search])

  return (
    <>
      <GrandmothersIntro />
      <GrandmothersToolbar search={search} onSearchChange={setSearch} />
      {loading && !hasProvidedGrandmothers ? (
        <p role="status" className="container py-8 text-center">
          جارٍ تحميل الجدّات…
        </p>
      ) : error && !hasProvidedGrandmothers ? (
        <div className="container grid justify-items-center gap-3 py-8 text-center">
          <p role="alert">تعذّر تحميل الجدّات.</p>
          <button
            type="button"
            onClick={retry}
            className="min-h-11 rounded-full bg-(--color-primary) px-5 text-(--color-on-primary)"
          >
            إعادة المحاولة
          </button>
        </div>
      ) : (
        <GrandmothersGrid
          grandmothers={visibleGrandmothers}
          onClearSearch={() => setSearch('')}
        />
      )}
    </>
  )
}
   
