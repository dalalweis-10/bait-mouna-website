import useProducts from '../../hooks/useProducts'
import ProductOverview from './components/ProductReviews/ProductReviews'
import ProductContents from './components/ProductContents/ProductContents'
import ProductStory from './components/ProductStory/ProductStory'
import ProductReviews from './components/ProductOverview/ProductOverview'
import RelatedProducts from './components/RelatedProducts/RelatedProducts'
import { Link, useParams } from 'react-router-dom'
import useProductDetails from '../../hooks/useProductDetails'

export default function BoxDetailsPage() {
  const { id } = useParams()
  const { data: box, isLoading, isError, error, refetch } = useProductDetails(id)
  const isNotFound = error?.response?.status === 404

  if (isLoading) {
    return <p role="status" className="container section">جارٍ تحميل تفاصيل الصندوق…</p>
  }

  if (isError || !box) {
    return (
      <main dir="rtl" className="container section grid justify-items-start gap-3">
        <p role="alert">{isNotFound ? 'الصندوق غير موجود.' : 'تعذّر تحميل تفاصيل الصندوق.'}</p>
        {!isNotFound && (
          <button type="button" onClick={() => refetch()} className="text-(--color-primary) underline">
            إعادة المحاولة
          </button>
        )}
        <Link to="/products" className="text-(--color-primary) underline">العودة للصناديق</Link>
      </main>
    )
  }

  const product = {
    ...box,
    contents: (box.boxItems ?? []).map(item => ({
      ...item,
      quantityLabel: item.quantity == null ? '' : String(item.quantity),
      to: `/items/${item.id}`,
    })),
    story: typeof box.story === 'string' ? { text: box.story } : box.story,
    reviews: Array.isArray(box.reviews) ? box.reviews : [],
  }

  return (
    <>
      <ProductOverview key={product.id} product={product} />
      <ProductContents items={product.contents} />
      <ProductStory story={product.story} />
      <ProductReviews
        rating={product.rating}
        reviewsCount={product.reviewsCount}
        reviews={product.reviews}
      />
      {product.grandmotherId != null && (
        <OtherBoxes
          currentBoxId={product.id}
          grandmotherId={product.grandmotherId}
          grandmotherName={product.grandmotherName}
        />
      )}
    </>
  )
}

function OtherBoxes({ currentBoxId, grandmotherId, grandmotherName }) {
  const { data: boxes = [] } = useProducts({ grandMotherId: grandmotherId })
  const related = boxes
    .filter(box => String(box.id) !== String(currentBoxId) && box.available)
    .slice(0, 3)

  return <RelatedProducts title={grandmotherName ? `اكتشفوا كمان من بوكسات ${grandmotherName}` : 'اكتشفوا كمان من بوكسات الجدّة'} products={related} />
}
