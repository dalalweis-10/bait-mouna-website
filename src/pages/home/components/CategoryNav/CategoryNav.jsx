import { Link } from 'react-router-dom'

// TODO: الأربع مسارات غير موجودة كـ Routes بعد. هذه قيم احتياطية إذا لم يرسل HomePage أي بيانات.
const DEFAULT_CATEGORIES = [
  { id: 'summer', label: 'المونة الصيفية', to: '/products?category=summer' },
  { id: 'winter', label: 'المونة الشتوية', to: '/products?category=winter' },
  { id: 'cooking', label: 'الطبخ', to: '/products?category=cooking' },
  { id: 'shippable', label: 'الاصناف القابلة للشحن', to: '/products?category=shippable' },
]

export default function CategoryNav({ categories = DEFAULT_CATEGORIES }) {
  if (!categories.length) return null

  return (
   <nav
  className="container pt-0 pb-8 "
  aria-label="التصنيفات"
>
  <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              to={category.to}
              className="interactive-button flex h-[52px] items-center justify-center rounded-(--radius-lg) bg-(--color-accent) px-3 text-center font-heading text-[length:var(--font-label-2)] font-bold text-(--color-on-accent) shadow-(--shadow-card) hover:bg-(--color-brown-dark) md:h-[60px] md:text-[length:var(--font-body-small)]"
            >
              {category.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}