import { FiCreditCard } from 'react-icons/fi'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import SubscriptionFrame from './components/SubscriptionFrame'
import Schedule from './components/SubscriptionSchedule'
import { price, pricing, total } from './subscriptionData'

export default function SubscriptionCheckoutPage({ base, planId, days, demo, payment }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  if (days.some((day) => !total(day.items))) return <Navigate to={base + '/meals'} replace />

  const { subtotal, discount, due } = pricing(days)
  const balance = demo.state.balance

  function confirm() {
    const result = demo.confirm(planId)
    if (result.error) setError(result.error)
    else navigate('/subscriptions/mine/' + result.id + '/confirmation', { replace: true })
  }

  return (
    <SubscriptionFrame title={payment ? 'الدفع من المحفظة' : 'سلّة الاشتراك'} back={base + (payment ? '/cart' : '/meals')} error={error}>
      <div className="grid gap-5 lg:grid-cols-[1fr_21rem]">
        <section className="self-start rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-5">
          {payment
            ? <div className="grid gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-(--color-primary)/10 text-(--color-primary)">
                    <FiCreditCard aria-hidden="true" size={21} />
                  </span>
                  <h2 className="text-xl font-bold">المحفظة التجريبية</h2>
                </div>
                <div className="rounded-xl bg-(--color-surface-warm-2) p-4">
                  <p className="text-sm">الرصيد المتاح</p>
                  <p className="mt-1 text-2xl font-bold text-(--color-primary-dark)">{price(balance)}</p>
                </div>
                <dl className="grid gap-2">
                  <div className="flex justify-between gap-3"><dt>المبلغ الذي سيُخصم</dt><dd className="font-semibold">{price(due)}</dd></div>
                  {balance >= due && (
                    <div className="flex justify-between gap-3 border-t border-(--color-border-soft) pt-3"><dt>الرصيد بعد الدفع</dt><dd className="font-semibold">{price(balance - due)}</dd></div>
                  )}
                </dl>
              </div>
            : <Schedule days={days} editLink={(_, index) => base + '/meals?day=' + index} />}
        </section>
        <section className="grid self-start gap-3 rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-5">
          <h2 className="text-xl">ملخّص الاشتراك</h2>
          <p>مجموع الطبخات {price(subtotal)}</p>
          <p>حسم ١٠٪ {price(discount)}</p>
          <p className="border-t border-(--color-border-soft) pt-3 font-bold">المبلغ المستحق {price(due)}</p>
          {payment && due > balance && <p role="alert" className="text-red-800">رصيد المحفظة غير كافٍ.</p>}
          {payment
            ? <Button disabled={due > balance} onClick={confirm}>ادفع وأكّد الاشتراك</Button>
            : <Button to={base + '/payment'}>تابع إلى المحفظة</Button>}
        </section>
      </div>
    </SubscriptionFrame>
  )
}
