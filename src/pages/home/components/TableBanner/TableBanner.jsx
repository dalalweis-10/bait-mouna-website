import { FiArrowLeft } from 'react-icons/fi'
import Button from '../../../../components/common/Button'
import image from '../../../../assets/lami.jpg'

function Ornament() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-3 text-(--color-accent)">
      <span className="h-px w-16 bg-(--color-divider-warm)" />
      <span>✧</span>
      <span className="h-px w-16 bg-(--color-divider-warm)" />
    </div>
  )
}

export default function TableBanner() {
  return (
    <section dir="rtl" className="container section" aria-labelledby="table-banner-title">
      <div className="grid items-center gap-2 sm:gap-6 rounded-(--radius-xl) bg-(--color-surface) p-4 md:grid-cols-[1.15fr_1fr] md:p-6">
        <div className="grid justify-items-center gap-3 px-2 py-3 sm:gap-5 sm:px-3 sm:py-5 text-center md:gap-7">
          <Ornament />
          <h2 id="table-banner-title" className="text-[length:var(--font-h4)] leading-snug">
            اللمّة بتحلى على سفرة النملية
          </h2>
          <p className="max-w-sm text-sm leading-loose text-(--color-text-secondary) sm:text-base">
            من خبز البيت وريحة المونة، لتفاصيل السفرة اللي بتجمع الأحباب.
            لكل أكلة حكاية، ولكل لمّة طعم ما بينتسى.
          </p>
          <Button to="/products" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-(--color-primary) px-5 py-2 text-sm font-semibold text-(--color-on-primary) hover:bg-(--color-primary-dark)">
            اكتشفوا الصناديق البيتية <FiArrowLeft aria-hidden="true" size={16} />
          </Button>
          <Ornament />
        </div>
        <img src={image} alt="سفرة شامية بأطباق ومونة بيتية" loading="lazy"
          className="aspect-[4/3] w-full max-sm:max-h-48 rounded-(--radius-lg) object-cover object-[50%_40%]" />
      </div>
    </section>
  )
}
