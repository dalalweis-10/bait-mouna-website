import HeroApron from '../../../../assets/hero-namliya-apron.jpg'
import './hero-section.css'

export default function HeroSection({
  title,
  description = 'مونة بيتية من وصفات الجدّات.',
}) {
  return (
    <section className="relative isolate w-full overflow-hidden" aria-labelledby="hero-title">
      <img
        src={HeroApron}
        alt=""
        className="home-hero-image absolute inset-0 -z-10 h-full w-full object-cover object-[42%_center] md:object-center"
      />
      <div className="home-hero-fade pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="container flex min-h-[420px] items-center py-16 md:min-h-[500px]">
        <div className="home-hero-copy max-w-[32rem] text-start">
          <h1 id="hero-title" className="leading-[1.25] text-(--color-surface)">
            {title ?? <>من إيدين جدّاتنا <span className="text-(--color-secondary)">لسفرتكم</span></>}
          </h1>
          <p className="mt-4 w-fit border-b border-(--color-secondary) pb-3 text-(--color-surface)/90">
            {description}
          </p>
          <p className="mt-4 text-sm text-(--color-surface)">
            طبخ بيتي · وصفات أصيلة · بإيدين جدّات
          </p>
        </div>
      </div>
    </section>
  )
}
