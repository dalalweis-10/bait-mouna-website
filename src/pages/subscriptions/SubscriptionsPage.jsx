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
    text: 'عدّل طبخات اليوم قبل بدايته بـ٢٤ ساعة.',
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

function PlanCard({ plan }) {
  return (
    <article className={cardClass + " flex h-full flex-col overflow-hidden p-2 shadow-(--shadow-card)"}>
      <div className="aspect-[8/3] overflow-hidden rounded-xl bg-(--color-surface-warm-2)">
        <img
          src={plan.image}
          alt=""
          loading="lazy"
          className="block h-full w-full object-cover object-[center_55%]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 px-1 pt-2 pb-1 sm:gap-3 sm:px-4 sm:pt-3 sm:pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base leading-tight sm:text-2xl">{plan.title}</h3>
          <span className="rounded-full bg-(--color-secondary)/45 px-3 py-1 text-sm font-bold">
            {plan.duration}
          </span>
        </div>

        <p className="text-sm leading-relaxed">{plan.description}</p>

        <div className="mt-auto flex justify-end border-t border-(--color-border-soft) pt-3">
          <Button
            to={"/subscriptions/" + plan.id + "/meals"}
            className="group inline-flex min-h-11! w-fit sm:min-h-9! items-center gap-1.5! rounded-lg! bg-(--color-primary) px-1.5! py-1! text-xs! sm:px-3! sm:text-sm! font-semibold text-(--color-on-primary) transition-colors hover:bg-(--color-primary-dark)"
          >
            {plan.action}
            <FiArrowLeft
              size={14}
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
    <ul className={`grid gap-2 sm:gap-4 ${columns}`}>
      {entries.map(({ icon: Icon, title, text }) => (
        <li
          key={title}
          className={`${cardClass} group grid content-start gap-1 p-2 sm:gap-2 sm:p-5`}
        >
          <span className="grid size-7 place-items-center sm:size-9 rounded-full bg-(--color-primary)/10 text-(--color-primary) transition-colors group-hover:bg-(--color-primary) group-hover:text-(--color-on-primary) motion-reduce:transition-none">
            <Icon aria-hidden="true" />
          </span>

          <h3 className="text-sm leading-snug sm:text-xl">{title}</h3>
          <p className="text-xs leading-relaxed sm:text-sm">{text}</p>
        </li>
      ))}
    </ul>
  )
}

export default function SubscriptionsPage() {
  return (
    <main dir="rtl" className="[&>div:nth-of-type(odd)]:bg-[#FAF6F0] [&>div:nth-of-type(even)]:bg-[#FFFFFF]">
      <div>
        <section className="container grid items-center gap-5 py-5 md:grid-cols-[minmax(0,440px)_minmax(0,420px)] md:justify-center md:gap-5 md:py-7">
          <div>
            <h1 className="text-[length:var(--font-h4)] leading-tight">
              خلي طعم البيت معك كل يوم
            </h1>
            <p className="mt-2 max-w-md text-[length:var(--font-body-small)]">
              مع اشتراكات مونة ستّي، تصلك أكلات بيتية ومونة سورية مختارة بعناية من أيدي الجدّات بشكل دوري ومنتظم، لتبقى مائدتك عامرة بالنكهات الأصيلة دون عناء.
            </p>
          </div>

          <img
            src={heroImage}
            alt=""
            className="h-28 w-full rounded-(--radius-xl) object-cover transition-[filter] duration-200 hover:brightness-105 motion-reduce:transition-none sm:h-48 md:h-52"
          />
        </section>
      </div>

      <div>
        <section
          className="container border-t border-(--color-border-soft) py-5 sm:py-10"
          aria-labelledby="subscription-plans"
        >
          <h2
            id="subscription-plans"
            className="text-center text-[length:var(--font-h4)]"
          >
            اختر خطة الاشتراك المناسبة لك
          </h2>
          <div className="mt-3 mb-6 flex justify-center">
            <p className="rounded-full bg-(--color-primary)/10 px-4 py-1 text-sm font-semibold text-(--color-primary-dark)">حسم ١٠٪ عند تأكيد الاشتراك</p>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-2 sm:gap-5">
            {plans.map(plan => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

        </section>
      </div>

      <div>
        <section
          className="container border-t border-(--color-border-soft) py-5 sm:py-10"
          aria-labelledby="subscription-steps"
        >
          <h2 id="subscription-steps" className="mb-5 text-[length:var(--font-h4)]">
            كيف يعمل الاشتراك؟
          </h2>
          <InfoGrid entries={steps} columns="grid-cols-3" />
        </section>
      </div>

      <div>
        <section
          className="container border-t border-(--color-border-soft) py-5 sm:py-10"
          aria-labelledby="subscription-benefits"
        >
          <h2 id="subscription-benefits" className="mb-5 text-[length:var(--font-h4)]">
            ليش تشترك معنا؟
          </h2>
          <InfoGrid entries={benefits} columns="grid-cols-2 lg:grid-cols-4" />
        </section>
      </div>
    </main>
  )
}