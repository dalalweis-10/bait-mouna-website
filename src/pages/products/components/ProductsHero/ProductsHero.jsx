const DEFAULT_TITLE = 'بوكسات معمولة بحب، من خيرات بيتنا'
const DEFAULT_DESCRIPTION =
  'اكتشفوا تشكيلة من بوكسات المونة والأكلات البيتية، محضّرة بعناية من وصفات جداتنا الأصيلة، لتوصل لعندكم نكهات البيت بكل حب.'

export default function ProductsHero({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  image,
  imageAlt = '',
  ornament,
}) {
  return (
    <section className="container pt-(--space-6) md:pt-(--space-8)" aria-labelledby="products-hero-title">
      <div className="relative overflow-hidden rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface-warm) shadow-(--shadow-card)">
        {ornament && (
          <img
            src={ornament}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
          />
        )}

        <div className="relative z-10 grid items-stretch md:grid-cols-2">
          <div className="flex flex-col justify-center gap-(--space-4) px-(--space-6) py-(--space-8) md:px-(--space-10)">
            <h1 id="products-hero-title" className="text-[length:var(--font-h3-alt)] leading-[1.4]">
              {title}
            </h1>
            <p className="text-[length:var(--font-body-small)] leading-[2] text-(--color-on-secondary)">
              {description}
            </p>
          </div>

          {/* حافة منحنية من جهة النص على التابلت والديسكتوب */}
          <div className="relative min-h-[220px] overflow-hidden md:min-h-[340px] md:rounded-s-[50%_50%]">
            {image ? (
              <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div className="absolute inset-0 bg-(--color-secondary)/40" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}