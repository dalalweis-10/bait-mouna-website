import { addCartItem } from '../../hooks/useCart'
import { useGrandmothers } from '../../hooks/useGrandmothers'
import useGrandmotherDetails from '../../hooks/useGrandmotherDetails'
import { useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import GiftFields from '../occasions-gifts/components/GiftFields/GiftFields'
import { FiGift, FiPlus, FiShoppingBag, FiX } from 'react-icons/fi'
import Button from '../../components/common/Button'
import SearchField from '../../components/common/SearchField'
import useItemDetails from '../../hooks/useItemDetails'
import heroImage from '../../assets/yourbox.png'

const MAX_ITEMS = 6

const sizeLabels = {
  SMALL: 'صغير',
  MEDIUM: 'وسط',
  LARGE: 'كبير',
}

function CustomBoxItemCard({ product, selectedItem, boxIsFull, onAdd, onQuantityChange }) {
  const [quantity, setQuantity] = useState(1)
  const needsDetails = !product.size || product.stockQuantity == null
  const { data: details, isFetching, isError, refetch } = useItemDetails(
    needsDetails ? product.id : undefined,
  )
  const size = details?.size ?? product.size
  const stock = details?.stockQuantity ?? product.stockQuantity
  const maxQuantity = stock == null ? 99 : Math.min(99, Math.max(0, Number(stock) || 0))
  const isSelected = selectedItem != null
  const selectedQuantity = selectedItem?.quantity ?? Math.min(quantity, maxQuantity)
  const canAdjust = isSelected || (!boxIsFull && maxQuantity > 0)
  function changeQuantity(nextQuantity) {
    if (selectedItem) {
      onQuantityChange(product.id, nextQuantity)
    } else {
      setQuantity(nextQuantity)
    }
  }

  const actionLabel = isSelected
    ? 'تمت الإضافة'
    : maxQuantity === 0
      ? 'نفد المخزون'
      : boxIsFull
        ? 'الصندوق ممتلئ'
        : 'أضف إلى الصندوق'

  return (
    <article className="interactive-card flex h-full min-w-0 flex-col overflow-hidden rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface)">
      <ProductThumbnail item={product} className="aspect-[4/3] w-full max-sm:aspect-video" />

      <div className="flex flex-1 flex-col gap-2 p-2 sm:gap-3 sm:p-4">
        <h3 className="font-heading text-base leading-snug sm:text-2xl">{product.name}</h3>
        {product.description && (
          <p className="mb-auto text-xs leading-relaxed sm:text-sm text-(--color-text-secondary)">
            {product.description}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-(--color-border-soft) pt-2 sm:pt-3">
          <div className="text-sm text-(--color-text-secondary)">
            {size ? (
              <span>الحجم {sizeLabels[size] ?? size}</span>
            ) : isFetching ? (
              <span>جارٍ تحميل الحجم…</span>
            ) : isError ? (
              <button type="button" onClick={() => refetch()} className="underline">
                إعادة تحميل الحجم
              </button>
            ) : (
              <span>الحجم غير محدّد</span>
            )}
          </div>

          <div role="group" aria-label={`كمية ${product.name}`} className="flex items-center rounded-lg border border-(--color-border-soft)">
            <button
              type="button"
              disabled={!canAdjust || selectedQuantity <= 1}
              onClick={() => changeQuantity(selectedQuantity - 1)}
              className="grid size-9 place-items-center disabled:opacity-40"
              aria-label={`إنقاص كمية ${product.name}`}
            >
              −
            </button>
            <output className="min-w-7 text-center tabular-nums">{selectedQuantity}</output>
            <button
              type="button"
              disabled={!canAdjust || selectedQuantity >= maxQuantity}
              onClick={() => changeQuantity(selectedQuantity + 1)}
              className="grid size-9 place-items-center disabled:opacity-40"
              aria-label={`زيادة كمية ${product.name}`}
            >
              +
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <bdi dir="ltr" className="font-bold text-[#92572F]">
            {product.price} $
          </bdi>
          <Button
            onClick={() => onAdd({ ...product, size, quantity: selectedQuantity })}
            disabled={isSelected || !canAdjust || (needsDetails && isFetching)}
            className="rounded-lg bg-(--color-primary) px-3 py-2 text-sm text-(--color-on-primary) disabled:opacity-55"
          >
            {actionLabel}
          </Button>
        </div>
      </div>
    </article>
  )
}

function ProductThumbnail({ item, className }) {
  if (item.image) {
    return <img src={item.image} alt="" className={`${className} object-cover`} />
  }

  return (
    <span
      className={`grid place-items-center bg-(--color-surface-warm-2) text-(--color-primary) ${className}`}
      aria-hidden="true"
    >
      <FiGift />
    </span>
  )
}

function BoxSummary({ items, onRemove, onConfirm, message, giftFields, isGift }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const emptySlots = MAX_ITEMS - items.length

  return (
    <section
      className="grid gap-4 rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface) p-4 sm:p-6"
      aria-labelledby="box-summary"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="box-summary" className="flex items-center gap-2 text-2xl">
          <FiGift aria-hidden="true" className="text-(--color-accent)" />
          محتويات صندوقك
        </h2>
        <p aria-live="polite">{items.length} من {MAX_ITEMS} أصناف</p>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6" aria-hidden="true">
        {items.map(item => (
          <ProductThumbnail
            key={item.id}
            item={item}
            className="aspect-square w-full rounded-lg"
          />
        ))}

        {Array.from({ length: emptySlots }, (_, index) => (
          <div
            key={`empty-${index}`}
            className="grid aspect-square place-items-center rounded-lg border border-dashed border-(--color-divider-warm) text-(--color-text-secondary)"
          >
            <FiPlus />
          </div>
        ))}
      </div>

      {items.length > 0 ? (
        <ul className="grid gap-2">
          {items.map(item => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-lg bg-(--color-surface-warm-2)/60 p-2.5"
            >
              <ProductThumbnail
                item={item}
                className="size-10 shrink-0 rounded-md"
              />
              <span className="min-w-0 flex-1 font-bold wrap-anywhere">
                {item.name} × {item.quantity}
              </span>
              <bdi dir="ltr" className="shrink-0">{item.price * item.quantity} $</bdi>

              <button
                type="button"
                onClick={() => onRemove(item.id)}
                aria-label={`إزالة ${item.name} من الصندوق`}
                className="grid size-9 shrink-0 place-items-center rounded-md text-(--color-accent) hover:bg-(--color-surface)"
              >
                <FiX aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>اختر من منتجات المتجر لتظهر محتويات صندوقك هنا.</p>
      )}

      {giftFields}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--color-border-soft) pt-4">
        <p className="flex items-center gap-2">
          إجمالي الصندوق
          <strong className="text-lg text-(--color-accent)">
            <bdi dir="ltr">{total} $</bdi>
          </strong>
        </p>

        <Button
          onClick={onConfirm}
          disabled={items.length === 0}
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-(--color-primary) px-3 py-1.5 text-sm text-(--color-on-primary) disabled:cursor-not-allowed disabled:opacity-55"
        >
          <FiShoppingBag size={15} aria-hidden="true" />
          {isGift ? 'متابعة كهدية' : 'أضف الصندوق إلى السلة'}
        </Button>
      </div>

      <p role="status" className="text-sm empty:hidden">{message}</p>
    </section>
  )
}

export default function CustomBoxPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [isGift, setIsGift] = useState(() => searchParams.get('gift') === '1')
  const [gift, setGift] = useState({ packagingType: 'GIFT_BOX', cardMessage: '' })

  function confirmBox() {
    if (!items.length) return

    if (!isGift) {
      const contents = items.map(({ id, name, size, quantity }) => ({
        id, name, size, quantity,
      }))
      const selectionKey = JSON.stringify([
        shopId,
        contents.map(({ id, quantity }) => `${id}:${quantity}`).sort(),
      ])

      addCartItem({
        id: `custom-box:${selectionKey}`,
        type: 'custom-box',
        name: 'صندوق مخصّص',
        quantity: 1,
        price: items.reduce((total, item) => total + item.price * item.quantity, 0),
        currency: '$',
        contents,
        customBox: {
          shopId,
          items: contents.map(({ id, quantity }) => ({ itemId: id, quantity })),
        },
      })

      navigate('/cart')
      return
    }

    if (!gift.cardMessage.trim()) {
      setMessage('اكتبوا رسالة بطاقة الإهداء قبل المتابعة.')
      return
    }

    navigate('/checkout', {
      state: {
        orderDraft: {
          items: [{
            id: 'custom-box',
            name: 'صندوق هدية مخصّص',
            quantity: 1,
            unit: 'صندوق',
            contents: items.map(({ id, name, size, quantity }) => ({ id, name, size, quantity })),
          }],
          customBox: {
            shopId,
            items: items.map(({ id, quantity }) => ({ id, quantity })),
          },
          giftOption: { ...gift, cardMessage: gift.cardMessage.trim() },
        },
      },
    })
  }
  const [shopId, setShopId] = useState('')
  const shopChangeDialog = useRef(null)
  const pendingShopId = useRef(null)
  const {
    data: shops,
    loading: shopsLoading,
    error: shopsError,
    retry: retryShops,
  } = useGrandmothers()
  const shopDetails = useGrandmotherDetails(shopId)
  const [category, setCategory] = useState('الكل')
  const [search, setSearch] = useState('')
  const [items, setItems] = useState([])
  const [message, setMessage] = useState('')

  const searchTerm = search.trim()
  const boxIsFull = items.length >= MAX_ITEMS

  const products = (shopDetails.isSuccess ? (shopDetails.data?.items ?? []) : [])
    .filter(product =>
      product.price != null &&
      String(product.price).trim() !== '' &&
      Number.isFinite(Number(product.price)) &&
      Number(product.price) >= 0 &&
      (product.stockQuantity == null || Number(product.stockQuantity) > 0),
    )
    .map(product => ({
      ...product,
      price: Number(product.price),
      category: product.categoryName?.trim() ?? '',
    }))

  const categories = [
    'الكل',
    ...new Set(products.map(product => product.category).filter(Boolean)),
  ]

  const visibleProducts = products.filter(product =>
    (category === 'الكل' || product.category === category) &&
    `${product.name} ${product.description ?? ''}`.includes(searchTerm),
  )

  function changeShop(nextShopId, confirmed = false) {
    if (nextShopId === shopId) return

    if (items.length && !confirmed) {
      pendingShopId.current = nextShopId
      shopChangeDialog.current.showModal()
      return
    }

    setShopId(nextShopId)
    setItems([])
    setCategory('الكل')
    setSearch('')
    setMessage('')
  }

  function addProduct(product) {
    if (!products.some(entry => entry.id === product.id)) return

    setItems(current => {
      const alreadySelected = current.some(item => item.id === product.id)

      if (alreadySelected || current.length >= MAX_ITEMS) return current

      return [...current, product]
    })
    setMessage('')
  }

  function updateProductQuantity(id, quantity) {
    setItems(current => current.map(item =>
      item.id === id ? { ...item, quantity } : item,
    ))
    setMessage('')
  }

  function removeProduct(id) {
    setItems(current => current.filter(item => item.id !== id))
    setMessage('')
  }

  return (
    <main dir="rtl">
      <dialog
        ref={shopChangeDialog}
        aria-labelledby="shop-change-title"
        aria-describedby="shop-change-description"
        onCancel={() => { pendingShopId.current = null }}
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-md overflow-y-auto rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface) p-5 text-start text-(--color-text-primary) shadow-(--shadow-card) backdrop:bg-(--color-text-primary)/50 sm:p-7"
      >
        <div className="mb-4 grid size-11 place-items-center rounded-full bg-(--color-surface-warm-2) text-(--color-primary)">
          <FiShoppingBag size={21} aria-hidden="true" />
        </div>
        <h2 id="shop-change-title" className="font-heading text-2xl">تغيير متجر الجدّة؟</h2>
        <p id="shop-change-description" className="mt-2 leading-relaxed text-(--color-text-secondary)">
          إذا غيّرتوا المتجر، رح تنحذف المنتجات اللي ضفتوها للصندوق الحالي.
        </p>
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <Button variant="outline" onClick={() => {
            pendingShopId.current = null
            shopChangeDialog.current.close()
          }}>
            إلغاء
          </Button>
          <Button onClick={() => {
            const nextShopId = pendingShopId.current
            pendingShopId.current = null
            shopChangeDialog.current.close()
            if (nextShopId != null) changeShop(nextShopId, true)
          }}>
            تغيير المتجر
          </Button>
        </div>
      </dialog>

      <section className="pt-7 sm:pt-10">
        <div className="container grid items-center gap-6 md:grid-cols-2 md:gap-10">
          <div className="grid gap-3">
            <h1 className="text-[length:var(--font-h4)] leading-tight">
              صندوقك على ذوقك
            </h1>
            <p className="max-w-md text-[length:var(--font-body-small)]">
              اختر المنتجات اللي بتحبّها من متجر جدة واحدة واجمعها بصندوقك الخاص.
            </p>
          </div>

          <img
            src={heroImage}
            alt=""
            className="h-48 w-full rounded-(--radius-xl) object-cover sm:h-56"
          />
        </div>
      </section>

      <hr className="container my-6 border-0 border-t border-(--color-border-soft) sm:my-8" />

      <div className="container grid gap-8 pb-8 sm:gap-12 sm:pb-12">
        <section aria-labelledby="box-products">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="box-products" className="text-[length:var(--font-h4)]">
              اختر محتويات صندوقك
            </h2>

            <label className="inline-flex items-center gap-2 text-sm">
              متجر الجدة
              <select
                value={shopId}
                disabled={shopsLoading || shopsError || shops.length === 0}
                onChange={event => changeShop(event.target.value)}
                className="rounded-full border border-(--color-border-soft) bg-transparent px-3 py-1 text-sm"
              >
                <option value="" disabled>
                  {shopsLoading ? 'جارٍ تحميل الجدّات…' : 'اختاروا متجر الجدّة'}
                </option>
                {shops.map(shop => (
                  <option key={shop.id} value={shop.id}>
                    {shop.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mb-6 border-b border-(--color-border-soft) pb-4">
            <SearchField
              id="custom-box-search"
              label="ابحث عن منتج للصندوق"
              placeholder="ابحث عن منتج…"
              value={search}
              onChange={setSearch}
              className="w-full sm:max-w-sm"
            />

            <div
              className="mt-3 flex flex-wrap gap-2"
              role="group"
              aria-label="تصنيفات المنتجات"
            >
              {categories.map(option => {
                const isActive = category === option

                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCategory(option)}
                    className={`rounded-full border px-3 py-1 text-sm ${
                      isActive
                        ? 'border-(--color-primary) bg-(--color-primary) text-(--color-on-primary)'
                        : 'border-(--color-border-soft) bg-transparent text-(--color-text-primary)'
                    }`}
                  >
                    {option}
                  </button>
                )
              })}
            </div>
          </div>

          {shopsLoading ? (
              <p role="status">جارٍ تحميل الجدّات…</p>
            ) : shopsError ? (
              <div className="grid justify-items-start gap-2">
                <p role="alert">تعذّر تحميل قائمة الجدّات.</p>
                <button type="button" onClick={retryShops} className="text-(--color-primary) underline">
                  إعادة المحاولة
                </button>
              </div>
            ) : shops.length === 0 ? (
              <p>ما في متاجر متاحة حاليًا.</p>
            ) : !shopId ? (
              <p>اختاروا متجر الجدّة لتظهر الأصناف.</p>
            ) : shopDetails.isLoading ? (
              <p role="status">جارٍ تحميل الأصناف…</p>
            ) : shopDetails.isError ? (
              <div className="grid justify-items-start gap-2">
                <p role="alert">تعذّر تحميل أصناف هالمتجر.</p>
                <button type="button" onClick={() => shopDetails.refetch()} className="text-(--color-primary) underline">
                  إعادة المحاولة
                </button>
              </div>
            ) : products.length === 0 ? (
              <p>ما في أصناف متاحة لهالمتجر حاليًا.</p>
            ) : visibleProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4">
              {visibleProducts.map(product => {
                return (
                  <CustomBoxItemCard
                    key={product.id}
                    product={product}
                    selectedItem={items.find(item => item.id === product.id)}
                    boxIsFull={boxIsFull}
                    onAdd={addProduct}
                    onQuantityChange={updateProductQuantity}
                  />
                )
              })}
            </div>
          ) : (
            <p className="rounded-lg border border-(--color-border-soft) p-5 text-center">
              ما في منتجات مطابقة للبحث.
            </p>
          )}
        </section>

        <BoxSummary
          items={items}
          onRemove={removeProduct}
          message={message}
          onConfirm={confirmBox}
          isGift={isGift}
          giftFields={
            <GiftFields
              enabled={isGift}
              onToggle={value => {
                setIsGift(value)
                setMessage('')
              }}
              value={gift}
              onChange={value => {
                setGift(value)
                setMessage('')
              }}
            />
          }
        />
      </div>
    </main>
  )
}