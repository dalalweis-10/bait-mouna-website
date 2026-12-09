import Button from '../../../components/common/Button'
import { dayLabel, total } from '../subscriptionData'
import SubscriptionMealImage from './SubscriptionMealImage'

export default function SubscriptionSchedule({ days, editLink, catalog, formatPrice }) {
  return (
    <ul className="grid gap-x-6 sm:grid-cols-2">
      {days.map(({ date, items }, index) => {
        const to = editLink?.(date, index)
        const meals = catalog.filter(meal => items[meal.id] > 0)

        return (
          <li key={date} className="flex min-w-0 flex-wrap items-start justify-between gap-3 border-b border-(--color-border-soft) py-3 last:border-b-0">
            <div className="min-w-0 flex-1">
              <h2 className="mb-2 text-base">{dayLabel(date)}</h2>
              <ul className="grid gap-2">
                {meals.map(meal => (
                  <li key={meal.id} className="flex items-center gap-2 text-sm text-(--color-on-secondary)">
                    <SubscriptionMealImage src={meal.image} fallback={meal.localImage} compact />
                    <span>{meal.name} × {items[meal.id]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <strong><bdi>{formatPrice(total(items, catalog))}</bdi></strong>
              {to && <Button variant="outline" to={to}>عدّل</Button>}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
