import Button from '../../components/common/Button'
import SubscriptionFrame from './components/SubscriptionFrame'
import Schedule from './components/SubscriptionSchedule'
import { dateFromToday, editable, plans, price } from './subscriptionData'

export default function SubscriptionDetailsPage({ record, confirmation }) {
  const details = '/subscriptions/mine/' + record.id
  const today = dateFromToday()
  const ended = record.days.at(-1).date < today
  const status = ended ? 'منتهٍ' : record.days[0].date > today ? 'لم يبدأ بعد' : 'نشط'

  return (
    <SubscriptionFrame title={confirmation ? 'تم تأكيد الاشتراك' : plans[record.plan].title} back="/subscriptions/mine">
      <section className="rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-5">
        <p>رقم الاشتراك <bdi>{record.id.slice(0, 8).toUpperCase()}</bdi> · {status}</p>
        <p className="my-3">المبلغ المدفوع <strong>{price(record.paid)}</strong></p>
        {confirmation
          ? <Button to={details}>اعرض اشتراكي</Button>
          : <Schedule days={record.days} editLink={(date) => editable(date) ? details + '/edit/' + date : undefined} />}
        {!confirmation && ended && <Button className="mt-4" to="/subscriptions">أنشئ اشتراكًا جديدًا</Button>}
      </section>
    </SubscriptionFrame>
  )
}
