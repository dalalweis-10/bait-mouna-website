import Button from '../../components/common/Button'
import SubscriptionFrame from './components/SubscriptionFrame'
import { dayLabel, plans } from './subscriptionData'

export default function MySubscriptionsPage({ records }) {
  return (
    <SubscriptionFrame title="اشتراكاتي">
      <div className="grid justify-items-start gap-3">
        {!records.length && <p>لسه ما عندك اشتراك.</p>}
        {records.map((record) => (
          <Button key={record.id} variant="outline" to={'/subscriptions/mine/' + record.id}>
            {plans[record.plan].title} · {dayLabel(record.days[0].date)}
          </Button>
        ))}
        <Button to="/subscriptions">أنشئ اشتراكًا جديدًا</Button>
      </div>
    </SubscriptionFrame>
  )
}
