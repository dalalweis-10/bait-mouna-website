
import SearchField from '../../../../components/common/SearchField'

export default function ProductsToolbar({
  search = '',
  onSearchChange,
  categories = [],
  activeCategory = 'all',
  onCategoryChange,
}) {
  return (
    <section
      className="container mt-(--space-8)"
      aria-label="البحث والتصنيفات"
    >
      {/* البحث */}
      <div className="flex justify-start">
        <div className="w-full max-w-[560px]">
          <SearchField
            id="products-search"
            label="ابحث عن صندوق"
            value={search}
            onChange={onSearchChange}
            placeholder="ابحث عن صندوق أو وصف..."
          />
        </div>
      </div>

      {/* التصنيفات */}
      {categories.length > 0 && (
        <div
          role="group"
          aria-label="التصنيفات"
          className="mt-(--space-4) flex flex-wrap items-center justify-start gap-2"
        >
          {categories.map((category) => {
            const active = category.id === activeCategory

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategoryChange?.(category.id)}
                aria-pressed={active}
                className={`
                  interactive-button
                  rounded-full
                  border
                  px-4
                  py-1.5
                  text-[length:var(--font-caption)]
                  transition-colors
                  duration-200
                  ${
                    active
                      ? 'border-(--color-primary) bg-(--color-primary) text-(--color-on-primary)'
                      : 'border-(--color-divider-warm) bg-(--color-surface) text-(--color-text-primary) hover:border-(--color-primary) hover:text-(--color-primary)'
                  }
                `}
              >
                {category.label}
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}
