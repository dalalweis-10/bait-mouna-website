import { useEffect, useRef } from 'react'
import { addCartItem } from '../../hooks/useCart'
import useProducts from '../../hooks/useProducts'
import ProductOverview from './components/ProductReviews/ProductReviews'
import ProductContents from './components/ProductContents/ProductContents'
import RelatedProducts from './components/RelatedProducts/RelatedProducts'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useProductDetails from '../../hooks/useProductDetails'

const MAX_OTHER_BOXES = 3

const getBoxItems = (box) => (Array.isArray(box?.boxItems) ? box.boxItems : [])

// معرّف الجدّة: من الصندوق إذا موجود، وإلا من أصنافه بشرط أن تكون كلها لنفس الجدّة
const getBoxGrandMotherId = (box) => {
  const direct = box?.grandMotherId ?? box?.grandmotherId
  if (direct != null) return direct

  const ids = getBoxItems(box).map(
    (boxItem) => boxItem.item?.grandMotherId ?? boxItem.grandMotherId,
  )
  if (ids.length === 0 || ids.some((value) => value == null)) return null
  return ids.every((value) => value === ids[0]) ? ids[0] : null
}

const getBoxGrandMotherName = (box) => {
  const direct = box?.grandMotherName ?? box?.grandmotherName
  if (direct) return direct
  const first = getBoxItems(box)[0]
  return first?.item?.grandMotherName ?? first?.grandMotherName ?? ''
}

export default function BoxDetailsPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const checkoutTimer = useRef(null)

  useEffect(() => () => window.clearTimeout(checkoutTimer.current), [id])

  function addBoxToCart(box, quantity) {
    const price = Number(box.price)

    if (!box.available || box.price == null || !Number.isFinite(price)) return

    const items = addCartItem({
      id: `box:${box.id}`,
      boxId: box.id,
      type: 'ready-box',
      name: box.name,
      price,
      currency: box.currency,
      quantity,
      contents: box.contents ?? [],
    })

    window.clearTimeout(checkoutTimer.current)
    checkoutTimer.current = window.setTimeout(() => {
      navigate('/checkout', { state: { orderDraft: { items } } })
    }, 1250)
  }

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
    contents: getBoxItems(box).map((boxItem) => ({
      ...boxItem,
      quantityLabel: boxItem.quantity == null ? '' : String(boxItem.quantity),
    })),
  }

  const grandMotherId = getBoxGrandMotherId(box)

  return (
    <>
      <ProductOverview key={product.id} product={product} onAddToCart={addBoxToCart} />
      <ProductContents items={product.contents} />
      {grandMotherId != null && (
        <OtherBoxes
          currentBoxId={product.id}
          grandMotherId={grandMotherId}
          grandMotherName={getBoxGrandMotherName(box)}
        />
      )}
    </>
  )
}

function OtherBoxes({ currentBoxId, grandMotherId, grandMotherName }) {
  const { data: boxes } = useProducts({ grandMotherId })

  const related = (Array.isArray(boxes) ? boxes : [])
    .filter(
      (box) =>
        String(box.id) !== String(currentBoxId) &&
        (box.available ?? box.isAvailable) !== false,
    )
    .slice(0, MAX_OTHER_BOXES)

  return (
    <RelatedProducts
      title={
        grandMotherName
          ? `اكتشفوا كمان من بوكسات ${grandMotherName}`
          : 'اكتشفوا كمان من بوكسات الجدّة'
      }
      products={related}
    />
  )
}