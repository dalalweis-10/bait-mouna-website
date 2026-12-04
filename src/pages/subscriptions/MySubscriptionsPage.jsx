import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import { useSession } from '../../hooks/useAuth'
import { useSubscriptions } from '../../hooks/useSubscriptions'
import SubscriptionFrame from './components/SubscriptionFrame'
import { subscriptionTitle } from './subscriptionLabels'

export default function MySubscriptionsPage() {
  const session = useSession()
  if (!session) return <Navigate to="/login" replace />
  return <SubscriptionsList key={session.user.id} userId={session.user.id} />
}

function SubscriptionsList({ userId }) {
  const [page, setPage] = useState(1)
  const { data, isPending, isError, refetch } = useSubscriptions(userId, page)

  return (
    <SubscriptionFrame title="اشتراكاتي">
      {isPending && <p role="status">جارٍ تحميل اشتراكاتك…</p>}
      {isError && (
        <div className="grid justify-items-start gap-3">
          <p role="alert">تعذّر تحميل اشتراكاتك.</p>
          <Button onClick={() => refetch()}>أعد المحاولة</Button>
        </div>
      )}
      {data && (
        <div className="grid justify-items-start gap-4">
          {!data.rows.length && <p>{page === 1 ? 'لا توجد لديك اشتراكات حتى الآن.' : 'لا توجد اشتراكات في هذه الصفحة.'}</p>}
          <ul className="grid w-full max-w-3xl gap-3">
            {data.rows.map((record) => (
              <li key={record.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-4">
                <h2 className="text-xl">{subscriptionTitle(record)}</h2>
                <Button variant="outline" to={'/subscriptions/mine/' + record.id}>اعرض التفاصيل</Button>
              </li>
            ))}
          </ul>
          {(page > 1 || data.next) && (
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>السابق</Button>
              <span>صفحة {page}</span>
              <Button variant="outline" disabled={!data.next} onClick={() => setPage(page + 1)}>التالي</Button>
            </div>
          )}
          <Button to="/subscriptions">أنشئ اشتراكًا جديدًا</Button>
        </div>
      )}
    </SubscriptionFrame>
  )
}
