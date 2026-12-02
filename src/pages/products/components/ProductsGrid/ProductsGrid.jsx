import ProductCard from '../ProductCard/ProductCard'

const countLabel = (n) => {
  if (n === 1) return 'بوكس واحد'
  if (n === 2) return 'بوكسان'
  if (n >= 3 && n <= 10) return `${n} بوكسات`
  return `${n} بوكساً`
}

export default function ProductsGrid({
  products = [],
  favorites,
  isLoading = false,
  isError = false,
  onRetry,
  onClearFilters,
  onToggleFavorite,
  onAddToCart,
}) {
  return (
    <section className="container section" aria-labelledby="products-title">
      <header className="mb-(--space-8) flex flex-wrap items-center justify-between gap-(--space-3) border-b border-(--color-border-soft) pb-(--space-4)">
        <h2 id="products-title" className="text-[length:var(--font-h4)] leading-[1.4]">
          البوكسات المتاحة
        </h2>
        {!isLoading && !isError && (
          <span role="status" className="text-[length:var(--font-label-2)] text-(--color-text-muted)">
            {countLabel(products.length)}
          </span>
        )}
      </header>

      {isLoading ? (
        <p role="status" className="py-(--space-12) text-center text-[length:var(--font-label-2)]">
          جارٍ التحميل...
        </p>
      ) : isError ? (
        <div className="py-(--space-12) text-center">
          <p role="alert" className="text-[length:var(--font-label-2)]">تعذّر تحميل البوكسات.</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="interactive-button mt-(--space-4) rounded-(--radius-md) bg-(--color-primary) px-(--space-6) py-(--space-2) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
            >
              إعادة المحاولة
            </button>
          )}
        </div>
      ) : products.length === 0 ? (
        <div className="py-(--space-12) text-center">
          <p className="text-[length:var(--font-label-2)] text-(--color-text-muted)">
            ما في بوكسات مطابقة لبحثك.
          </p>
          {onClearFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="interactive-button mt-(--space-4) rounded-(--radius-md) bg-(--color-primary) px-(--space-6) py-(--space-2) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
            >
              مسح البحث والتصنيف
            </button>
          )}
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-(--space-6) sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                isFavorite={favorites?.has(product.id) ?? false}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}