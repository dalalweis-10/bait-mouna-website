import Button from '../../../components/common/Button'

export default function SubscriptionMealPicker({ items, onChange, catalog, formatPrice, showImages = false }) {
  return (
    <ul className={showImages ? "grid grid-cols-2 gap-3 lg:grid-cols-3" : "grid gap-3 sm:grid-cols-2"}>
      {catalog.map((meal) => {
        const quantity = items[meal.id] ?? 0
        return (
          <li key={meal.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-2 sm:p-4">
            {showImages && meal.image && <img src={meal.image} alt="" loading="lazy" className="aspect-video w-full sm:aspect-[4/3] rounded-lg object-cover" />}
            <div>
              <h3 className="text-sm leading-snug sm:text-xl">{meal.name}</h3>
              <p className="mt-2 font-semibold text-[#92572F]">{formatPrice(meal.price)}</p>
              {meal.grandmotherName && (
                <p className="mt-1 text-sm text-(--color-text-muted)">
                  من مطبخ {meal.grandmotherName}
                </p>
              )}
            </div>
            <div className="flex items-center gap-1 [&_.site-button]:!size-9 [&_.site-button]:!min-h-0 [&_.site-button]:!min-w-0 [&_.site-button]:!p-0" role="group" aria-label={'كمية ' + meal.name}>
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
