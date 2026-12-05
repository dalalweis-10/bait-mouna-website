import Button from '../../../components/common/Button'
import { meals, price } from '../subscriptionData'

export default function SubscriptionMealPicker({ items, onChange, catalog = meals, formatPrice = price }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {catalog.map((meal) => {
        const quantity = items[meal.id] ?? 0
        return (
          <li key={meal.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-4">
            <div>
              <h3 className="text-xl">{meal.name}</h3>
              <p>{formatPrice(meal.price)}</p>
            </div>
            <div className="flex items-center gap-2" role="group" aria-label={'كمية ' + meal.name}>
              <Button variant="outline" disabled={!quantity} onClick={() => onChange({ ...items, [meal.id]: quantity - 1 })}>−</Button>
              <output className="min-w-5 text-center">{quantity}</output>
              <Button variant="outline" disabled={quantity >= (meal.limit ?? 99)} onClick={() => onChange({ ...items, [meal.id]: quantity + 1 })}>+</Button>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
