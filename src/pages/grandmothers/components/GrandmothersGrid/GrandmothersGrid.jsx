import GrandmotherCard from '../GrandmotherCard/GrandmotherCard'

const countLabel = (n) => {
  if (n === 1) return 'جدّة واحدة'
  if (n === 2) return 'جدّتان'
  if (n >= 3 && n <= 10) return `${n} جدّات`
  return `${n} جدّة`
}

export default function GrandmothersGrid({ grandmothers = [], onClearSearch }) {
  return (
    <section className="container section" aria-labelledby="grandmothers-title">
      <header className="mb-(--space-8) flex flex-wrap items-center justify-between gap-(--space-3) border-b border-(--color-border-soft) pb-(--space-4)">
        <h2 id="grandmothers-title" className="text-[length:var(--font-h4)] leading-[1.4]">
          جداتنا
        </h2>
        <span role="status" className="text-[length:var(--font-label-2)] text-(--color-text-muted)">
          {countLabel(grandmothers.length)}
        </span>
      </header>

      {grandmothers.length === 0 ? (
        <div className="py-(--space-12) text-center">
          <p className="text-[length:var(--font-label-2)] text-(--color-text-muted)">
            ما في جدّات مطابقة لبحثك.
          </p>
          {onClearSearch && (
            <button
              type="button"
              onClick={onClearSearch}
              className="interactive-button mt-(--space-4) rounded-(--radius-md) bg-(--color-primary) px-(--space-6) py-(--space-2) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
            >
              مسح البحث
            </button>
          )}
        </div>
      ) : (
        <ul className="grid max-sm:grid-cols-2 max-sm:gap-2 gap-x-(--space-6) gap-y-(--space-10) sm:grid-cols-2 lg:grid-cols-3">
          {grandmothers.map((grandmother) => (
            <li
              key={grandmother.id}
              className="mx-auto w-full max-w-[330px] [container-type:inline-size]"
            >
              <GrandmotherCard grandmother={grandmother} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}