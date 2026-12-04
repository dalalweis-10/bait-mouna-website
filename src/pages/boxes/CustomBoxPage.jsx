import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import GiftFields from '../occasions-gifts/components/GiftFields/GiftFields'
import { FiGift, FiPlus, FiShoppingBag, FiX } from 'react-icons/fi'
import Button from '../../components/common/Button'
import SearchField from '../../components/common/SearchField'
import GrandmotherItemCard from '../grandmothers/components/GrandmotherItemCard/GrandmotherItemCard'
import heroImage from '../../assets/yourbox.png'

const MAX_ITEMS = 6

const categories = ['الكل', 'مونة ومخللات', 'خلطات بيتية']

const shops = [
  { id: 'om-alabd', name: 'أم العبد' },
  { id: 'om-khaled', name: 'أم خالد' },
]

const imageFiles = import.meta.glob(
  '/src/assets/product-details/*.{webp,png,jpg,jpeg}',
  { eager: true, query: '?url', import: 'default' },
)

function getProductImage(productId) {
  return Object.entries(imageFiles).find(([path]) =>
    path.split('/').pop()?.startsWith(`${productId}.`),
  )?.[1]
}

const products = [
  {
    id: 'makdous',
    shopId: 'om-alabd',
    name: 'المكدوس البلدي',
    category: 'مونة ومخللات',
    description: 'باذنجان محشو بالجوز والفليفلة ومحفوظ بزيت الزيتون.',
    price: 14,
  },
  {
    id: 'olives',
    shopId: 'om-alabd',
    name: 'الزيتون المكبوس',
    category: 'مونة ومخللات',
    description: 'زيتون أخضر متبّل بالليمون والفليفلة.',
    price: 9,
  },
  {
    id: 'pickles',
    shopId: 'om-alabd',
    name: 'المخللات المشكلة',
    category: 'مونة ومخللات',
    description: 'خضار بلدية مخلّلة على الطريقة البيتية.',
    price: 7,
  },
  {
    id: 'zaatar',
    shopId: 'om-alabd',
    name: 'الزعتر البلدي',
    category: 'خلطات بيتية',
    description: 'خلطة زعتر وسمسم وسماق.',
    price: 8,
  },
  {
    id: 'pepper',
    shopId: 'om-khaled',
    name: 'دبس الفليفلة',
    category: 'خلطات بيتية',
    description: 'دبس فليفلة أحمر بنكهة بيتية.',
    price: 9,
  },
].map(product => ({
  ...product,
  image: getProductImage(product.id),
}))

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
  const total = items.reduce((sum, item) => sum + item.price, 0)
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
                {item.name}
              </span>
              <bdi dir="ltr" className="shrink-0">{item.price} $</bdi>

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
      setMessage('تمت معاينة اختيارات الصندوق.')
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
            contents: items.map(({ id, name }) => ({ id, name })),
          }],
          customBox: {
            shopId,
            items: items.map(({ id }) => ({ id, quantity: 1 })),
          },
          giftOption: { ...gift, cardMessage: gift.cardMessage.trim() },
        },
      },
    })
  }
  const [shopId, setShopId] = useState(shops[0].id)
  const [category, setCategory] = useState(categories[0])
  const [search, setSearch] = useState('')
  const [items, setItems] = useState([])
  const [message, setMessage] = useState('')

  const searchTerm = search.trim()
  const boxIsFull = items.length >= MAX_ITEMS

  const visibleProducts = products.filter(product =>
    product.shopId === shopId &&
    (category === 'الكل' || product.category === category) &&
    `${product.name} ${product.description}`.includes(searchTerm),
  )

  function changeShop(nextShopId) {
    if (items.length && !window.confirm('تغيير المتجر سيفرغ الصندوق الحالي. متابعة؟')) {
      return
    }

    setShopId(nextShopId)
    setItems([])
    setCategory(categories[0])
    setSearch('')
    setMessage('')
  }

  function addProduct(product) {
    setItems(current => {
      const alreadySelected = current.some(item => item.id === product.id)

      if (alreadySelected || current.length >= MAX_ITEMS) return current

      return [...current, product]
    })
    setMessage('')
  }

  function removeProduct(id) {
    setItems(current => current.filter(item => item.id !== id))
    setMessage('')
  }

  return (
    <main dir="rtl">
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
                onChange={event => changeShop(event.target.value)}
                className="rounded-full border border-(--color-border-soft) bg-transparent px-3 py-1 text-sm"
              >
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

          {visibleProducts.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleProducts.map(product => {
                const isSelected = items.some(item => item.id === product.id)
                let actionLabel = 'أضف إلى الصندوق'

                if (isSelected) actionLabel = 'تمت الإضافة'
                else if (boxIsFull) actionLabel = 'الصندوق ممتلئ'

                return (
                  <GrandmotherItemCard
                    key={product.id}
                    item={product}
                    actionLabel={actionLabel}
                    disabled={isSelected || boxIsFull}
                    onAction={addProduct}
                    showDivider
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