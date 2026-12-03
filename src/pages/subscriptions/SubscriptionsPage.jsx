import { useState } from 'react'
import {
  FiArrowLeft,
  FiCalendar,
  FiCheck,
  FiClock,
  FiHeart,
  FiSliders,
  FiUsers,
} from 'react-icons/fi'
import Button from '../../components/common/Button'
import heroImage from '../../assets/sub.png'
import weeklyImage from '../../assets/sub-week.jpg'
import monthlyImage from '../../assets/sub-month.jpg'

const plans = [
  {
    id: 'week',
    title: 'الاشتراك الأسبوعي',
    duration: '٧ أيام',
    image: weeklyImage,
    description: 'رتّب وجباتك للأيام السبعة الجاية.',
    action: 'اختر وجبات الأسبوع',
  },
  {
    id: 'month',
    title: 'الاشتراك الشهري',
    duration: '٣٠ يوماً',
    image: monthlyImage,
    description: 'خطّط لوجباتك على مدار شهر.',
    action: 'اختر وجبات الشهر',
  },
]

const steps = [
  {
    icon: FiCalendar,
    title: 'اختر المدة',
    text: 'اختار اشتراك ٧ أيام أو ٣٠ يوم حسب حاجتك.',
  },
  {
    icon: FiSliders,
    title: 'اختر وجباتك لكل يوم',
    text: 'نسّق وجباتك من مطابخ الجدات ضمن نفس الاشتراك.',
  },
  {
    icon: FiCheck,
    title: 'راجع اشتراكك وأكّد الطلب',
    text: 'راجع الوجبات والإجمالي حسب اختياراتك قبل التأكيد.',
  },
]

const benefits = [
  {
    icon: FiUsers,
    title: 'وجبات من أكثر من جدة',
    text: 'جرّب وصفات من مطابخ مختلفة ضمن اشتراك واحد.',
  },
  {
    icon: FiSliders,
    title: 'مرونة بالاختيار',
    text: 'عدّل الوجبة أو غيّر الجدة قبل موعد الوجبة بـ٢٤ ساعة.',
  },
  {
    icon: FiHeart,
    title: 'أكل بيتي',
    text: 'وجبات محضّرة بإيدين الجدات.',
  },
  {
    icon: FiClock,
    title: 'تخطيط أسهل',
    text: 'رتّب وجبات الأيام الجاية من مكان واحد.',
  },
]

const cardClass =
  'rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) transition-[border-color,box-shadow,translate] duration-200 hover:border-(--color-primary)/40 hover:shadow-sm motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none'

function PlanCard({ plan, onSelect }) {
  return (
    <article className={`${cardClass} flex h-full flex-col overflow-hidden shadow-(--shadow-card)`}>
      <div className="aspect-video overflow-hidden bg-(--color-surface-warm-2)">
        <img
          src={plan.image}
          alt=""
          loading="lazy"
          className="block h-full w-full object-cover object-[center_55%]"
        />
      </div>

      <div className="flex flex-1 flex-col items-start gap-2 p-4 sm:p-5">
        <span className="rounded-full bg-(--color-secondary)/45 px-3 py-1 text-sm font-bold">
          {plan.duration}
        </span>

        <h3 className="text-xl leading-tight sm:text-2xl">{plan.title}</h3>
        <p className="text-sm leading-relaxed">{plan.description}</p>

        <div className="mt-auto flex w-full justify-end border-t border-(--color-border-soft) pt-3">
          <Button
            className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-(--color-primary) px-4 py-2 text-sm font-semibold text-(--color-on-primary) transition-colors hover:bg-(--color-primary-dark) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary) motion-reduce:transition-none"
            onClick={() => onSelect(plan)}
          >
            {plan.action}
            <FiArrowLeft
              size={16}
              aria-hidden="true"
              className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
            />
          </Button>
        </div>
      </div>
    </article>
  )
}

function InfoGrid({ entries, columns }) {
  return (
    <ul className={`grid gap-4 ${columns}`}>
      {entries.map(({ icon: Icon, title, text }) => (
        <li
          key={title}
          className={`${cardClass} group grid content-start gap-2 p-4 sm:p-5`}
        >
          <span className="grid size-9 place-items-center rounded-full bg-(--color-primary)/10 text-(--color-primary) transition-colors group-hover:bg-(--color-primary) group-hover:text-(--color-on-primary) motion-reduce:transition-none">
            <Icon aria-hidden="true" />
          </span>

          <h3 className="text-xl">{title}</h3>
          <p className="text-sm">{text}</p>
        </li>
      ))}
    </ul>
  )
}

export default function SubscriptionsPage() {
  const [selectedPlan, setSelectedPlan] = useState(null)

  return (
    <main dir="rtl">
      <section className="container grid items-center gap-5 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)] md:gap-8 md:py-7">
        <div>
          <h1 className="text-[length:var(--font-h4)] leading-tight">
            خلي طعم البيت معك كل يوم
          </h1>
          <p className="mt-2 max-w-md text-[length:var(--font-body-small)]">
            رتّب وجباتك اليومية من مطابخ الجدات، واختر مدة الاشتراك اللي بتناسبك.
          </p>
        </div>

        <img
          src={heroImage}
          alt=""
          className="h-40 w-full rounded-(--radius-xl) object-cover transition-[filter] duration-200 hover:brightness-105 motion-reduce:transition-none sm:h-48 md:h-52"
        />
      </section>

      <section
        className="container border-t border-(--color-border-soft) py-8 sm:py-10"
        aria-labelledby="subscription-plans"
      >
        <h2
          id="subscription-plans"
          className="text-center text-[length:var(--font-h4)]"
        >
          اختر خطة الاشتراك المناسبة لك
        </h2>
        <p className="mx-auto mt-2 mb-6 max-w-lg text-center">
          دفعة واحدة للمدة المختارة، والتجديد اختياري من حسابك.
        </p>

        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          {plans.map(plan => (
            <PlanCard key={plan.id} plan={plan} onSelect={setSelectedPlan} />
          ))}
        </div>

        {selectedPlan && (
          <p role="status" className="mx-auto mt-4 max-w-4xl text-sm">
            اخترت {selectedPlan.title}. اختيار الوجبات بيتفعّل لما تجهز صفحته.
          </p>
        )}
      </section>

      <section
        className="container border-t border-(--color-border-soft) py-8 sm:py-10"
        aria-labelledby="subscription-steps"
      >
        <h2 id="subscription-steps" className="mb-5 text-[length:var(--font-h4)]">
          كيف يعمل الاشتراك؟
        </h2>
        <InfoGrid entries={steps} columns="sm:grid-cols-3" />
      </section>

      <section
        className="container border-t border-(--color-border-soft) py-8 sm:py-10"
        aria-labelledby="subscription-benefits"
      >
        <h2 id="subscription-benefits" className="mb-5 text-[length:var(--font-h4)]">
          ليش تشترك معنا؟
        </h2>
        <InfoGrid entries={benefits} columns="sm:grid-cols-2 lg:grid-cols-4" />
      </section>
    </main>
  )
}