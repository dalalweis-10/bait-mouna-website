import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FiHeart, FiPackage, FiTruck, FiUsers } from 'react-icons/fi'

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
  const sectionRef = useRef(null)
  const hasSteps = steps.length > 0

  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let animation
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return

      animation = section.animate(
        [{ opacity: 0.65, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 650, easing: 'ease-out' },
      )
      observer.disconnect()
    }, { threshold: 0.15 })

    observer.observe(section)
    return () => {
      observer.disconnect()
      animation?.cancel()
    }
  }, [hasSteps])

  if (!hasSteps) return null

  return (
        <section
      ref={sectionRef}
      className="w-full bg-(--color-surface-warm) px-(--space-4) py-(--space-8) md:px-(--space-8) md:py-(--space-12)"
            aria-labelledby="how-it-works-title"
            >
        <div className="mx-auto w-full">
            <header className="mx-auto max-w-[36rem] text-center">
          <h2 id="how-it-works-title" className="text-balance text-[length:var(--font-h4)] leading-[1.25]">
            كيف بتوصلك طعمة البيت؟
          </h2>
          <p className="mt-(--space-2) text-[length:var(--font-label-2)]">
            أربع خطوات بسيطة بين مطبخ الجدّة وسفرتك.
          </p>
        </header>

        <div className="relative mt-(--space-6) md:mt-(--space-8)">
          <div
            className="absolute inset-x-[12.5%] top-7 hidden border-t border-dashed border-(--color-divider-warm) lg:block"
            aria-hidden="true"
          />

          <ol className="relative grid grid-cols-1 gap-x-(--space-6) gap-y-(--space-6) sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <li key={step.id} className="flex flex-col items-center text-center">
                  <div className="relative">
                    <span className="relative z-10 flex size-10 sm:size-14 items-center justify-center rounded-full border border-(--color-border-soft) bg-(--color-surface-warm-2) text-(--color-icon-primary)">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <span
                      className="absolute -end-1 -top-1 z-20 flex size-6 items-center justify-center rounded-full bg-(--color-accent) text-[length:var(--font-caption)] text-(--color-on-accent)"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                  </div>

                  <h3 className="mt-(--space-3) font-(family-name:--font-body) text-[length:var(--font-body-small)] font-semibold leading-[1.4]">
                    {step.title}
                  </h3>
                  <p className="mt-(--space-2) max-w-[16rem] text-pretty text-[length:var(--font-caption)] leading-[1.65]">
                    {step.description}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="mt-(--space-6) text-center md:mt-(--space-8)">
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