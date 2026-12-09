import BoxDetailsPage from './BoxDetailsPage'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  FiArchive,
  FiCheck,
  FiClock,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiUnlock,
} from 'react-icons/fi'
import Button from '../../components/common/Button'
import GrandmotherItemCard from '../grandmothers/components/GrandmotherItemCard/GrandmotherItemCard'
import SectionHeading from '../grandmothers/components/SectionHeading/SectionHeading'

const products = [
  {
    id: 'makdous',
    name: 'المكدوس البلدي',
    image: 'makdous.webp',
    description: 'مكدوس بيتي على أصوله، محشو بالجوز والفليفلة والثوم، ومحفوظ بزيت الزيتون.',
    price: 14,
    sizes: [
      { name: 'صغير', weight: '٥٠٠ غ', price: 14 },
      { name: 'وسط', weight: '٨٥٠ غ', price: 22 },
      { name: 'كبير', weight: '١٫٥ كغ', price: 36 },
    ],
    ingredients: [
      { name: 'الباذنجان', description: 'حبّات بلدية صغيرة' },
      { name: 'الجوز', description: 'جوز بلدي مفروم' },
      { name: 'الفليفلة', description: 'فليفلة حمراء مطحونة' },
      { name: 'الثوم', description: 'ثوم بلدي مهروس' },
      { name: 'زيت الزيتون', description: 'زيت زيتون بكر' },
      { name: 'الملح', description: 'ملح خشن' },
    ],
    preparation: 'يُصفّى الباذنجان البلدي، ثم يُحشى بالجوز والفليفلة والثوم ويُغمر بزيت الزيتون.',
    notes: [
      {
        label: 'طريقة التخزين المناسبة',
        text: 'راجع تعليمات التخزين على العبوة.',
        icon: FiArchive,
      },
      {
        label: 'مدة الصلاحية',
        text: 'راجع التاريخ المطبوع على العبوة.',
        icon: FiClock,
      },
      {
        label: 'إرشادات بعد فتح العبوة',
        text: 'اتبع تعليمات الحفظ على العبوة.',
        icon: FiUnlock,
      },
    ],
  },
  {
    id: 'olives',
    name: 'الزيتون المكبوس',
    image: 'olives.webp',
    description: 'زيتون أخضر متبّل بالليمون والفليفلة.',
    price: 12,
  },
  {
    id: 'zaatar',
    name: 'الزعتر البلدي',
    image: 'zaatar.webp',
    description: 'خلطة زعتر بري مع السمسم والسماق.',
    price: 10,
  },
  {
    id: 'pepper',
    name: 'دبس الفليفلة',
    image: 'pepper.webp',
    description: 'فليفلة حمراء مطحونة بنكهة بيتية.',
    price: 11,
  },
  {
    id: 'pickles',
    name: 'المخللات المشكلة',
    image: 'pickles.webp',
    description: 'خضار مشكلة من المونة البيتية.',
    price: 9,
  },
]

const imageFiles = import.meta.glob(
  '/src/assets/product-details/*.{webp,png,jpg,jpeg}',
  { eager: true, query: '?url', import: 'default' },
)

function productImage(product) {
  return imageFiles[`/src/assets/product-details/${product.image}`]
}

export function ProductPurchase({ product, grandmotherName = 'أم العبد' }) {
  const maxQuantity = Number.isFinite(product.stockQuantity)
    ? Math.max(0, Math.min(99, product.stockQuantity))
    : 99
  const isOutOfStock = maxQuantity === 0
  const sizes = product.sizes ?? [{ name: 'عبوة واحدة', weight: product.size, price: product.price }]
  const [sizeIndex, setSizeIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')
  const selectedSize = sizes[sizeIndex]

  function changeQuantity(amount) {
    setQuantity(current => Math.min(maxQuantity, Math.max(1, current + amount)))
    setMessage('')
  }

  return (
    <section className="grid min-w-0 content-center gap-4 p-5 sm:gap-5 sm:p-6">
      <div>
        <h1 className="mb-1 text-[length:var(--font-h4)] leading-tight">
          {product.name}
        </h1>
        <p className="text-sm font-bold text-(--color-primary) mt-3">
          {grandmotherName ? `تحضير الجدة ${grandmotherName}` : null}
        </p>
        <p className="mt-3 text-[length:var(--font-body-small)] leading-relaxed">
          {product.description}
        </p>
      </div>

      <fieldset className="min-w-0">
        <legend className="mb-2 text-sm font-bold">اختر الحجم</legend>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {sizes.map((size, index) => (
            <label key={size.name} className="min-w-0 cursor-pointer">
              <input
                type="radio"
                name="product-size"
                className="peer sr-only"
                checked={sizeIndex === index}
                onChange={() => {
                  setSizeIndex(index)
                  setMessage('')
                }}
              />
              <span className="grid h-full gap-0.5 rounded-lg border border-(--color-border-soft) bg-(--color-surface-warm-2)/40 px-1.5 py-1.5 peer-checked:border-(--color-primary) peer-checked:bg-(--color-primary)/10 peer-focus-visible:outline-2 peer-focus-visible:outline-(--color-primary) sm:px-2">
                <span className="flex items-center justify-between gap-1 text-xs sm:text-sm">
                  <strong>{size.name}</strong>
                  <bdi dir="ltr" className="font-bold">${size.price}</bdi>
                </span>
                {size.weight && (
                  <span className="text-center text-xs text-(--color-text-secondary)">
                    {size.weight}
                  </span>
                )}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-3">
        <div
          className="flex h-10 shrink-0 items-center rounded-lg border border-(--color-border-soft)"
          role="group"
          aria-label="الكمية"
        >
          <button
            type="button"
            className="grid size-9 place-items-center disabled:opacity-40"
            onClick={() => changeQuantity(-1)}
            disabled={quantity === 1}
            aria-label="إنقاص الكمية"
          >
            <FiMinus aria-hidden="true" />
          </button>

          <output className="min-w-5 text-center" aria-label="الكمية المختارة">
            {isOutOfStock ? 0 : quantity}
          </output>

          <button
            type="button"
            className="grid size-9 place-items-center disabled:opacity-40"
            onClick={() => changeQuantity(1)}
            disabled={quantity >= maxQuantity}
            aria-label="زيادة الكمية"
          >
            <FiPlus aria-hidden="true" />
          </button>
        </div>

        <Button
          className="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-(--color-primary) px-3 text-sm text-white hover:bg-(--color-primary-dark)"
          disabled={isOutOfStock}
          onClick={() =>
            setMessage(`اختيارك: ${quantity} × ${selectedSize.name}. هذه معاينة للسلة.`)
          }
        >
          <FiShoppingBag aria-hidden="true" />
          {isOutOfStock ? 'نفد المخزون' : 'أضف إلى السلة'}
        </Button>
      </div>

      <p role="status" className="text-sm empty:hidden">{message}</p>
    </section>
  )
}

export default function ProductDetailsPage() {
  const { id } = useParams()

  return /^\d+$/.test(id ?? '') ? <BoxDetailsPage /> : <LocalProductDetails />
}

function LocalProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(item => item.id === id)

  if (!product) {
    return (
      <main className="container section grid justify-items-start gap-4" dir="rtl">
        <h1 className="text-[length:var(--font-h2)]">تفاصيل المنتج</h1>
        <p>تفاصيل هذا المنتج ستظهر بعد ربط بيانات المنتجات.</p>
        <Button
          to="/products/makdous"
          className="rounded-lg bg-(--color-primary) px-4 py-2 text-white"
        >
          جرّب تفاصيل المكدوس
        </Button>
        <Link className="underline underline-offset-4" to="/products">
          ارجع إلى المنتجات
        </Link>
      </main>
    )
  }

  const image = productImage(product)
  const relatedProducts = products.filter(item => item.id !== product.id)

  function openProduct(item) {
    navigate(`/products/${item.id}`)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <main dir="rtl" className="pt-3 sm:pt-8">
      <div className="container">
        <nav
          className="mb-5 flex flex-wrap gap-2 text-sm sm:mb-6"
          aria-label="مسار الصفحة"
        >
          <Link className="underline underline-offset-4" to="/products">
            المنتجات
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="mx-auto mb-5 grid sm:mb-10 max-w-5xl overflow-hidden rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) sm:mb-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div className="aspect-[4/3] bg-(--color-surface-warm-2) md:relative md:aspect-auto">
            {image ? (
              <img
                src={image}
                alt={product.name}
                className="h-full w-full object-cover md:absolute md:inset-0"
              />
            ) : (
              <div className="grid h-full place-items-center">
                <p>صورة {product.name}</p>
              </div>
            )}
          </div>

          <ProductPurchase key={product.id} product={product} />
        </div>

        {product.ingredients && (
          <section className="mb-8 sm:mb-10" aria-labelledby="product-ingredients">
            <h2
              id="product-ingredients"
              className="mb-4 text-[length:var(--font-h4)] sm:mb-5"
            >
              شو بيحتوي؟
            </h2>

            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {product.ingredients.map(({ name, description }) => (
                <li
                  key={name}
                  className="grid justify-items-center gap-1 rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-3 text-center"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-(--color-primary)/10 text-(--color-primary)">
                    <FiCheck aria-hidden="true" />
                  </span>
                  <strong>{name}</strong>
                  <span className="text-xs">{description}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {product.preparation && (
          <section className="mb-10 rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) p-5 sm:mb-12 sm:p-6">
            <h2 className="mb-2 text-2xl">محضّر على أصوله</h2>
            <p>{product.preparation}</p>

            <dl className="mt-5 grid gap-3 border-t border-(--color-border-soft) pt-4 sm:grid-cols-3">
              {product.notes.map(({ label, text, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-lg bg-(--color-surface-warm-2)/50 p-3"
                >
                  <dt className="flex items-center gap-2 text-sm font-bold">
                    <Icon
                      className="size-4 shrink-0 text-(--color-primary)"
                      aria-hidden="true"
                    />
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed">{text}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>

      <section
        className="container pb-(--section-spacing)"
        aria-labelledby="related-products"
      >
        <SectionHeading id="related-products" title="نكهات تانية من أم العبد" />

        <ul className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map(item => (
            <li key={item.id}>
              <GrandmotherItemCard
                item={{ ...item, image: productImage(item) }}
                actionLabel="اكتشف المنتج"
                onAction={openProduct}
              />
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}