export default function AuthLayout({
  image,
  imageAlt = '',
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <section className="container mb-(--section-spacing)">
      <div className="grid overflow-hidden rounded-(--radius-xl) bg-(--color-surface) md:grid-cols-2">
        {/* الجهة اليمنى (RTL): البطاقة */}
        <div className="flex items-center justify-center px-(--space-4) py-(--space-10) md:px-(--space-8)">
          <div className="w-full max-w-[440px] rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface-warm) p-(--space-6) shadow-(--shadow-hover) md:p-(--space-8)">
            <h1 className="text-[length:var(--font-h4)] leading-[1.4]">{title}</h1>
            {subtitle && (
              <p className="mt-(--space-2) text-[length:var(--font-label-2)] text-(--color-text-primary)">
                {subtitle}
              </p>
            )}
            <div className="mt-(--space-6)">{children}</div>
            {footer && (
              <div className="mt-(--space-6) border-t border-dashed border-(--color-divider-warm) pt-(--space-4) text-center text-[length:var(--font-caption)]">
                {footer}
              </div>
            )}
          </div>
        </div>

        {/* الجهة اليسرى: الصورة تملأ نصفها كاملاً */}
        <div className="relative order-first min-h-[260px] md:order-last md:min-h-[640px]">
          <img
            src={image}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover object-left"
          />
        </div>
      </div>
    </section>
  )
}