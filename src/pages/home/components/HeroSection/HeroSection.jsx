// TODO (أنت): تأكد من مسار الصورة. يفضّل نسخة بدون نص مصدّرة من المصمم
import HeroNamliah from "../../../../assets/HeroNamliah.jpg"

const DEFAULT_TITLE = 'لأن بعض النكهات بتضلّ بالذاكرة'
const DEFAULT_DESCRIPTION =
  'من وصفات الجدّات وأكلات البيت الأصيلة، للمونة المحضّرة بحب... منجمعلكم نكهات بتحمل عبق الماضي وبتحلي سفرتكم بكل يوم.'

export default function HeroSection({ title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION }) {
  return (
    <section className="relative w-full overflow-hidden" aria-labelledby="hero-title">
      <img
        src={HeroNamliah}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[15%_center]"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />

      <div className="container relative flex min-h-[340px] items-center py-(--space-10) md:min-h-[440px]">
        <div className="max-w-[520px]">
          <h1 id="hero-title" className="text-[length:var(--font-h2)] leading-[1.35]">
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