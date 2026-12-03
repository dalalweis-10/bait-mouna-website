import { Link } from 'react-router-dom'
import { FiHeart, FiPackage, FiTruck, FiUsers } from 'react-icons/fi'

// TODO: نصوص تسويقية مقترحة مني، راجعها مع صاحب المشروع (خصوصاً كلام الشحن والتحضير)
const DEFAULT_STEPS = [
  {
    id: 'choose',
    icon: FiUsers,
    title: 'اختيار الجدّة',
    description: 'تصفّح جدّاتنا، واستمع إلى حكاية كل واحدة منهن، ثم اختر الأقرب إلى قلبك.',
  },
  {
    id: 'order',
    icon: FiPackage,
    title: 'طلب الصندوق',
    description: 'اختر من صناديق المونة والأكلات البيتية ما يليق بسفرتك.',
  },
  {
    id: 'cook',
    icon: FiHeart,
    title: 'تحضير بحبّ',
    description: 'يُحضَّر طلبك بوصفة الجدّة الأصيلة وبعناية البيت.',
  },
  {
    id: 'deliver',
    icon: FiTruck,
    title: 'توصيل إلى بابك',
    description: 'يصلك الطلب إلى باب بيتك، ونشحن إلى خارج البلد أيضاً.',
  },
]

export default function HowItWorks({ steps = DEFAULT_STEPS }) {
  if (!steps.length) return null

  return (
        <section
            className="border-y border-(--color-border-soft) bg-(--color-surface-warm) py-(--space-8) md:py-(--space-5)"
            aria-labelledby="how-it-works-title"
            >
        <div className="container">
            <header className="text-center">
          <h2 id="how-it-works-title" className="text-[length:var(--font-h4)] leading-[1.4]">
            كيف بتوصلك طعمة البيت؟
          </h2>
          <p className="mt-(--space-2) text-[length:var(--font-label-2)]">
            أربع خطوات بسيطة بين مطبخ الجدّة وسفرتك.
          </p>
        </header>

        <div className="relative mt-(--space-10)">
          {/* الخط المنقّط بين الدوائر (على الشاشات الكبيرة فقط) */}
          <div
            className="absolute inset-x-[12.5%] top-7 hidden border-t border-dashed border-(--color-divider-warm) lg:block"
            aria-hidden="true"
          />

          <ol className="relative grid grid-cols-1 gap-(--space-8) sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <li key={step.id} className="flex flex-col items-center text-center">
                  <div className="relative">
                    <span className="relative z-10 flex size-14 items-center justify-center rounded-full border border-(--color-border-soft) bg-(--color-surface-warm-2) text-(--color-icon-primary)">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <span
                      className="absolute -end-1 -top-1 z-20 flex size-6 items-center justify-center rounded-full bg-(--color-accent) text-[length:var(--font-caption)] text-(--color-on-accent)"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                  </div>

                  <h3 className="mt-(--space-4) font-(family-name:--font-body) text-[length:var(--font-body-small)] font-semibold leading-[1.4]">
                    {step.title}
                  </h3>
                  <p className="mt-(--space-2) max-w-[240px] text-[length:var(--font-caption)] leading-[1.9]">
                    {step.description}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="mt-(--space-10) text-center">
          <Link
            to="/grandmothers"
            className="interactive-button inline-flex h-11 items-center justify-center rounded-(--radius-md) bg-(--color-primary) px-(--space-8) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
          >
            اكتشف جدّاتنا
          </Link>
        </div>
      </div>
    </section>
  )
}