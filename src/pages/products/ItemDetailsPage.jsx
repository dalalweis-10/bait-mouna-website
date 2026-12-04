import { Link, useParams } from 'react-router-dom'
import useItemDetails from '../../hooks/useItemDetails'
import { ProductPurchase } from './ProductDetailsPage'

export default function ItemDetailsPage() {
  const { id } = useParams()
  const { data: item, isLoading, isError, error, refetch } = useItemDetails(id)
  const isNotFound = error?.response?.status === 404

  if (isLoading) {
    return <p role="status" className="container section">جارٍ تحميل تفاصيل الصنف…</p>
  }

  if (isError || !item) {
    return (
      <main dir="rtl" className="container section grid justify-items-start gap-3">
        <p role="alert">{isNotFound ? 'الصنف غير موجود.' : 'تعذّر تحميل تفاصيل الصنف.'}</p>
        {!isNotFound && (
          <button type="button" onClick={() => refetch()} className="text-(--color-primary) underline">
            إعادة المحاولة
          </button>
        )}
        <Link to="/grandmothers" className="text-(--color-primary) underline">
          تصفّح مطابخ الجدّات
        </Link>
      </main>
    )
  }

  return (
    <main dir="rtl" className="container section">
      <div className="mx-auto grid max-w-5xl gap-5">
        {item.grandMotherId != null && item.grandMotherName && (
          <Link
            to={`/grandmothers/${item.grandMotherId}`}
            className="w-fit text-(--color-primary) underline underline-offset-4"
          >
            مطبخ {item.grandMotherName}
          </Link>
        )}

        <div className="grid overflow-hidden rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="relative aspect-[4/3] bg-(--color-surface-warm-2) md:aspect-auto">
            {item.image && (
              <img src={item.image} alt={item.name} className="absolute inset-0 size-full object-cover" />
            )}
          </div>

          <ProductPurchase
            key={item.id}
            product={item}
            grandmotherName={item.grandMotherName ?? ''}
          />
        </div>

        {item.story && (
          <section className="rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) p-5 sm:p-6">
            <h2 className="mb-2 font-heading text-2xl">حكاية الصنف</h2>
            <p className="whitespace-pre-line leading-relaxed">{item.story}</p>
          </section>
        )}

        {item.recipe && (
          <details className="rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) p-5 sm:p-6">
            <summary className="cursor-pointer font-heading text-2xl">الوصفة وطريقة التحضير</summary>
            <p className="mt-4 whitespace-pre-line leading-relaxed">{item.recipe}</p>
          </details>
        )}
      </div>
    </main>
  )
}