
import ProductCard from '../ProductCard/ProductCard'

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
  const actionButton =
    'interactive-button mt-(--space-4) rounded-(--radius-md) bg-(--color-primary) px-(--space-6) py-(--space-2) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)'

  return (
    <section
      className="container section"
      aria-labelledby="products-title"
    >
      {/* عنوان القسم وعدد المنتجات */}
      <header className="mb-(--space-4) flex items-center justify-between gap-3">
        <h2
          id="products-title"
          className="text-[length:var(--font-h4)] font-semibold leading-[1.4]"
        >
          الصناديق المتاحة
        </h2>

        <span className="text-[length:var(--font-caption)] text-(--color-text-muted)">
          الصناديق المعروضة ({products.length})
        </span>
      </header>

      {isLoading ? (
        <p
          role="status"
          className="py-(--space-12) text-center text-[length:var(--font-label-2)]"
        >
          جارٍ التحميل...
        </p>
      ) : isError ? (
        <div className="py-(--space-12) text-center">
          <p role="alert" className="text-[length:var(--font-label-2)]">
            تعذّر تحميل البوكسات.
          </p>

          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className={actionButton}
            >
              إعادة المحاولة
            </button>
          )}
        </div>
      ) : products.length === 0 ? (
        <div className="py-(--space-12) text-center">
          <p className="text-[length:var(--font-label-2)] text-(--color-text-muted)">
            {onClearFilters
              ? 'لا توجد صناديق مطابقة للبحث أو التصنيف.'
              : 'ما في صناديق متاحة حاليًا.'}
          </p>

          {onClearFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className={actionButton}
            >
              مسح البحث والتصنيف
            </button>
          )}
        </div>
      ) : (
        <ul className="stagger-grid grid grid-cols-1 gap-x-(--space-4) gap-y-(--space-5) sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id} className="min-w-0">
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
