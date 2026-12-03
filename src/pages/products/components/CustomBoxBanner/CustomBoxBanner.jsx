
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiGift } from 'react-icons/fi'

export default function CustomBoxBanner({
  title = 'صندوق على ذوقك',
  description = 'اختاروا المنتجات التي تحبونها، واجمعوها بصندوق واحد يناسب ذوقكم.',
  label = 'أنشئ صندوقك الخاص',
  to = '/custom-box',
  background,
}) {
  return (
    <section className="relative w-full overflow-hidden bg-(--color-surface-warm)">
      {/* صورة الخلفية */}
      {background && (
        <img
          src={background}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left opacity-100"        />
      )}

      {/* طبقة خفيفة لتحسين وضوح المحتوى */}
      <div
        className="absolute inset-0 bg-(--color-surface-warm)/20"
        aria-hidden="true"
      />

      {/* المحتوى */}
        <div className="relative z-10 flex min-h-[240px] flex-col items-center justify-center gap-(--space-3) px-(--space-4) py-(--space-6) text-center md:min-h-[280px]">        <span className="flex size-14 items-center justify-center rounded-full bg-(--color-secondary)/60 text-(--color-accent)">
          <FiGift size={26} aria-hidden="true" />
        </span>

        <h2 className="text-[length:var(--font-h4)] leading-[1.4]">
          {title}
        </h2>

        <p className="max-w-[650px] text-[length:var(--font-label-2)] leading-[1.9] text-(--color-on-secondary)">
          {description}
        </p>

        <Link
          to={to}
          className="interactive-button mt-(--space-2) inline-flex h-12 items-center justify-center gap-(--space-2) rounded-full bg-(--color-primary) px-(--space-8) text-[length:var(--font-label-2)] text-(--color-on-primary) transition-colors hover:bg-(--color-primary-dark)"
        >
          {label}
          <FiArrowLeft size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
