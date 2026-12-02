import { Link } from 'react-router-dom'
import { FiArrowLeft, FiGift } from 'react-icons/fi'

export default function CustomBoxBanner({
  title = 'نمليتك على ذوقك',
  description = 'اختاروا المنتجات التي تحبونها، واجمعوها ببوكس واحد يناسب ذوقكم.',
  label = 'أنشئ بوكسك الخاص',
  to = '/custom-box', // TODO: لا يوجد Route بهذا المسار بعد
  ornament,
}) {
  return (
    <section className="container pb-(--section-spacing)">
      <div className="relative overflow-hidden rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface-warm) shadow-(--shadow-card)">
        {ornament && (
          <img
            src={ornament}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
          />
        )}

        <div className="relative z-10 flex flex-col items-center gap-(--space-6) px-(--space-6) py-(--space-8) text-center md:flex-row md:justify-between md:px-(--space-10) md:text-start">
          <div className="flex flex-col items-center gap-(--space-4) md:flex-row">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-(--color-secondary)/50 text-(--color-accent)">
              <FiGift size={24} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-[length:var(--font-h4)] leading-[1.4]">{title}</h2>
              <p className="mt-(--space-1) text-[length:var(--font-label-2)] text-(--color-on-secondary)">
                {description}
              </p>
            </div>
          </div>

          <Link
            to={to}
            className="interactive-button inline-flex h-12 shrink-0 items-center justify-center gap-(--space-2) rounded-full bg-(--color-primary) px-(--space-8) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
          >
            {label}
            <FiArrowLeft size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}