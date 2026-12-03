
const DEFAULT_TITLE = 'صناديق معمولة بحب، من خيرات بيتنا'

const DEFAULT_DESCRIPTION =
  'اكتشفوا تشكيلة من صناديق المونة والأكلات البيتية، محضّرة بعناية من وصفات جداتنا الأصيلة، لتوصل لعندكم نكهات البيت بكل حب.'

export default function ProductsHero({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  image,
  imageAlt = '',
}) {
  return (
    <section
      className="relative w-full overflow-hidden bg-(--color-surface-warm)"
      aria-labelledby="products-hero-title"
    >
      <div className="container relative grid items-center gap-(--space-8) py-(--space-10) lg:grid-cols-2 lg:gap-(--space-12) lg:py-(--space-12)">
        
        {/* صورة الهيرو */}
            <div className="order-1 mx-auto w-full max-w-[520px] overflow-hidden rounded-(--radius-xl) border-4 border-(--color-surface) shadow-(--shadow-hover) lg:order-2">               {image ? (
            <img
              src={image}
              alt={imageAlt}
              className="aspect-[16/10] w-full object-cover"
            />
          ) : (
            <div
              className="aspect-[16/10] w-full bg-(--color-secondary)/40"
              aria-hidden="true"
            />
          )}
        </div>

        {/* نص الهيرو */}
          <div className="order-2 text-center lg:order-1 lg:text-start">         
          <h1
            id="products-hero-title"
            className="text-[length:var(--font-h3)] leading-[1.35]"
          >
            {title}
          </h1>

          <p className="mt-(--space-4) text-[length:var(--font-body-small)] leading-[2] text-(--color-on-secondary)">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
