import SubscriptionMealImage from './SubscriptionMealImage'
import Button from '../../../components/common/Button'

export default function SubscriptionMealPicker({ items, onChange, catalog, formatPrice, showImages = false }) {
  return (
    <ul className={showImages ? "grid grid-cols-2 gap-3 lg:grid-cols-3" : "grid gap-3 sm:grid-cols-2"}>
      {catalog.map((meal) => {
        const quantity = items[meal.id] ?? 0
        return (
          <li key={meal.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-4">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <SubscriptionMealImage src={meal.image} fallback={meal.localImage} />
              <div className="min-w-0">
                <h3 className="text-xl">{meal.name}</h3>
              <p className="mt-1">{formatPrice(meal.price)}</p>
              {meal.grandmotherName && (
                <p className="mt-1 text-sm text-(--color-text-muted)">
                  من مطبخ {meal.grandmotherName}
                </p>
              )}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2" role="group" aria-label={'كمية ' + meal.name}>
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
