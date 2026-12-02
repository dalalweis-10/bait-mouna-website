import SearchField from '../../../../components/common/SearchField'

export default function GrandmothersToolbar({ search = '', onSearchChange }) {
  return (
    <section className="container mt-(--space-8)" aria-label="البحث عن جدة">
      <div className="mx-auto max-w-[640px] rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface-warm) p-(--space-3) shadow-(--shadow-card)">
        <SearchField
          id="grandmothers-search"
          label="ابحث عن جدة بالاسم"
          value={search}
          onChange={onSearchChange}
          placeholder="ابحث عن جدة بالاسم (مثال: أم العبد)..."
        />
      </div>
    </section>
  )
}