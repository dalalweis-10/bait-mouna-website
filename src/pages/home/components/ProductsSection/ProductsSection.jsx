import { Link, useNavigate } from 'react-router-dom'
import { FiChevronLeft, FiEdit2 } from 'react-icons/fi'

// TODO (أنت): ضع مسارات صور البوكسات الصحيحة
import oliveBoxImage from '../../../../assets/Background+HorizontalBorder (1).png'
import breakfastBoxImage from '../../../../assets/Background+HorizontalBorder (2).png'
import picklesBoxImage from '../../../../assets/Background+HorizontalBorder.png'

const DEFAULT_PRODUCTS = [
  {
    id: 'olive-box',
    name: 'بوكس مونة الزيتون',
    grandmaName: 'أم خليل',
    description:
      'تشكيلة موسم القطاف تضم مرطبانات زيتون أخضر وأسود وزيتون مكبوس بالليمون، مع قنينة زيت زيتون بكر معصور على البارد.',
    price: 38,
    image: oliveBoxImage,
  },
  {
    id: 'breakfast-box',
    name: 'بوكس الفطور الشامي',
    grandmaName: 'أم فؤاد',
    description:
      'فطور الصباح الدافي على سفرة العائلة: لبنة مكعزلة بزيت الزيتون، زيتون أخضر مرصوص، زعتر بلدي بالسمسم، ومربى تين بيتي.',
    price: 36,
    image: breakfastBoxImage,
  },
  {
    id: 'pickles-box',
    name: 'بوكس المخللات البيتية',
    grandmaName: 'أم نادر',
    description:
      'مقرمشات العائلة الشامية من خيار مكبوس بالثوم، لفت وردي مصبوغ بالشمندر، وقليلة حارة ومخللات مشكلة بدون مواد حافظة.',
    price: 29,
    image: picklesBoxImage,
  },
]

export default function ProductsSection({ products = DEFAULT_PRODUCTS, onOrder }) {
  const navigate = useNavigate()

  // TODO: عند وجود صفحة تفاصيل المنتج / منطق السلة مرّر onOrder من HomePage
  const handleOrder = (product) => {
    if (onOrder) onOrder(product)
    else navigate(`/products/${product.id}`)
  }

  if (!products.length) return null

  return (
    <section className="container section">
      <div className="rounded-(--radius-xl)  bg-(--color-surface-warm) p-(--space-4) shadow-(--shadow-card) md:p-(--space-6)">
        <header className="mb-(--space-6) flex flex-wrap items-center justify-between gap-(--space-3) border-b border-(--color-border-soft) pb-(--space-4)">
          <h2 className="text-[length:var(--font-h4)] leading-[1.4]">
            البوكسات الأكثر طلباً من مطبخ الجدات
          </h2>
          <Link
            to="/products"
            className="flex items-center gap-(--space-1) text-[length:var(--font-label-2)] text-(--color-accent) hover:underline"
          >
            تصفّح جميع المأكولات والمونة
            <FiChevronLeft size={18} />
          </Link>
        </header>

        <ul className="grid grid-cols-1 gap-(--space-6) md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <li key={product.id}>
              <article className="interactive-card flex h-full flex-col overflow-hidden rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface-warm)">
                <img
                  src={product.image}
                  alt={product.name}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-1 flex-col gap-(--space-3) p-(--space-4)">
                  <p className="flex items-center gap-(--space-2) text-[length:var(--font-caption)] text-(--color-text-secondary)">
                    <FiEdit2 size={14} />
                    وصفة الجدة {product.grandmaName}
                  </p>
                  <h3 className="text-[length:var(--font-label-1)] leading-[1.4]">
                    {product.name}
                  </h3>
                  <p className="flex-1 text-[length:var(--font-caption)] leading-[1.9]">
                    {product.description}
                  </p>
                  <div className="mt-(--space-2) flex items-end justify-between gap-(--space-3)">
                    <button
                      type="button"
                      onClick={() => handleOrder(product)}
                      className="interactive-button rounded-(--radius-md) bg-(--color-primary) px-(--space-5) py-(--space-2) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
                    >
                      اطلب البوكس
                    </button>
                    <div className="text-end">
                      <span className="block text-[length:var(--font-caption)] text-(--color-text-secondary)">
                        سعر البوكس
                      </span>
                      <span className="text-[length:var(--font-label-1)] font-bold text-(--color-accent)">
                        {product.price} $
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}