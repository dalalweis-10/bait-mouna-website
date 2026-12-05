import Button from '../../../components/common/Button'
import { dayLabel, meals, price, total } from '../subscriptionData'

export default function SubscriptionSchedule({ days, editLink, catalog = meals, formatPrice = price }) {
  return (
    <ul className="divide-y divide-(--color-border-soft)">
      {days.map(({ date, items }, index) => {
        const to = editLink?.(date, index)
        return (
          <li key={date} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div>
              <h2 className="text-lg">{dayLabel(date)}</h2>
              <p className="text-sm">{catalog.filter((meal) => items[meal.id]).map((meal) => meal.name + ' × ' + items[meal.id]).join('، ')}</p>
            </div>
            <div className="flex items-center gap-3">
              <strong>{formatPrice(total(items, catalog))}</strong>
              {to && <Button variant="outline" to={to}>عدّل</Button>}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
