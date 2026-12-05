import { Navigate, useParams } from 'react-router-dom'
import Button from '../../components/common/Button'
import { useSession } from '../../hooks/useAuth'
import { useSubscription } from '../../hooks/useSubscriptions'
import SubscriptionFrame from './components/SubscriptionFrame'
import { subscriptionStatus, subscriptionTitle } from './subscriptionLabels'

export default function AccountSubscriptionPage() {
  const { id } = useParams()
  const session = useSession()
  if (!session) return <Navigate to="/login" replace />
  return <AccountSubscription userId={session.user.id} id={id} />
}

function AccountSubscription({ userId, id }) {
  const { data, isPending, isError, refetch } = useSubscription(userId, id)
  const days = Array.isArray(data?.days) ? data.days : []

  return (
    <SubscriptionFrame title={data ? subscriptionTitle(data) : 'تفاصيل الاشتراك'} back="/subscriptions/mine">
      {isPending && <p role="status">جارٍ تحميل الاشتراك…</p>}
      {isError && (
        <div className="grid justify-items-start gap-3">
          <p role="alert">تعذّر تحميل تفاصيل الاشتراك.</p>
          <Button onClick={() => refetch()}>أعد المحاولة</Button>
        </div>
      )}
      {data && (
        <section className="grid max-w-3xl gap-3 rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-5">
          <p>رقم الاشتراك <bdi>{data.id}</bdi></p>
          {data.status && <p>الحالة: {subscriptionStatus(data.status)}</p>}
          {data.status === 'PENDING' && <Button to={'/wallet?subscriptionId=' + id}>تابع إلى المحفظة</Button>}
          {days.length > 0 && (
            <>
              <h2 className="text-xl">جدول الطبخات</h2>
              <ul className="grid gap-3">
                {days.map((day) => (
                  <li key={day.id ?? day.date} className="rounded-lg bg-(--color-surface-warm-2) p-3">
                    <p className="font-bold"><bdi>{String(day.date ?? '').slice(0, 10)}</bdi></p>
                    {Array.isArray(day.items) && day.items.map((line) => (
                      <p key={line.id ?? line.itemId}>{line.item?.name ?? ('صنف رقم ' + line.itemId)} × {line.quantity}</p>
                    ))}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </SubscriptionFrame>
  )
}
