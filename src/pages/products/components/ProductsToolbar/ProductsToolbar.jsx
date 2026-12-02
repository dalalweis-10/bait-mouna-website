import SearchField from '../../../../components/common/SearchField'

export default function ProductsToolbar({
  search = '',
  onSearchChange,
  categories = [],
  activeCategory = 'all',
  onCategoryChange,
}) {
  return (
    <section className="container mt-(--space-8)" aria-label="البحث والتصنيفات">
      <div className="mx-auto flex max-w-[760px] flex-col gap-(--space-3) rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface-warm) p-(--space-3) shadow-(--shadow-card)">
        <SearchField
          id="products-search"
          label="ابحث عن بوكس"
          value={search}
          onChange={onSearchChange}
          placeholder="ابحث عن اسم بوكس (مثال: بوكس مؤونة الشتاء)..."
        />

        {categories.length > 0 && (
          <div role="group" aria-label="التصنيفات" className="flex flex-wrap justify-center gap-(--space-2)">
            {categories.map((category) => {
              const active = category.id === activeCategory
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange?.(category.id)}
                  aria-pressed={active}
                  className={`interactive-button rounded-full border px-(--space-4) py-(--space-1) text-[length:var(--font-caption)] ${
                    active
                      ? 'border-(--color-primary) bg-(--color-primary) text-(--color-on-primary)'
                      : 'border-(--color-border-soft) bg-(--color-surface-warm-2) text-(--color-text-primary)'
                  }`}
                >
                  {category.label}
                </button>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}