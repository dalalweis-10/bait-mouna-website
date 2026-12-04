import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function SubscriptionFrame({ title, back = '/subscriptions', error, children }) {
  const destination = back.endsWith("/cart") ? "سلّة الاشتراك"
    : back.endsWith("/meals") ? "اختيار الطبخات"
    : back === "/subscriptions/mine" ? "اشتراكاتي"
    : back.startsWith("/subscriptions/mine/") ? "تفاصيل الاشتراك"
    : "خطط الاشتراك"

  return (
    <main dir="rtl" className="container min-h-[50vh] py-8 sm:py-12">
      <Link to={back} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-(--color-border-soft) bg-(--color-surface-warm-2) px-4 py-2 text-sm font-semibold text-(--color-primary-dark) transition-colors hover:bg-(--color-secondary)/45">
        <FiArrowRight aria-hidden="true" size={16} />
        {destination}
      </Link>
      <h1 className="my-5 border-b border-(--color-border-soft) pb-4 text-3xl">{title}</h1>
      {error && <p role="alert" className="mb-4 text-red-800">{error}</p>}
      {children}
    </main>
  )
}
