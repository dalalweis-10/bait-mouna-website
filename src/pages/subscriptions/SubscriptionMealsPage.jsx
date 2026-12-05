import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Button from '../../components/common/Button'
import SubscriptionFrame from './components/SubscriptionFrame'
import MealPicker from './components/SubscriptionMealPicker'
import { dayLabel, subscriptionPrice as price, total } from './subscriptionData'

export default function SubscriptionMealsPage({ base, plan, days, onSave, catalog }) {
  const [query, setQuery] = useSearchParams()
  const [error, setError] = useState('')
  const requested = Number(query.get('day'))
  const index = Number.isInteger(requested) && requested >= 0 && requested < days.length ? requested : 0
  const week = Math.floor(index / 7)
  const day = days[index]
  const completed = days.filter((entry) => catalog.some(meal => entry.items[meal.id] > 0)).length
  const selectDay = (next) => setQuery({ day: next }, { replace: true })

  function update(items) {
    setError(onSave(days.map((entry, position) => position === index ? { ...entry, items } : entry)) ?? '')
  }

  return (
    <SubscriptionFrame title={'اختر طبخاتك · ' + plan.title} error={error}>
      <div className="grid gap-5 lg:grid-cols-[16rem_1fr]">
        <aside className="self-start rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-4">
          <p className="mb-3" role="status">اخترت طبخات {completed} من {days.length} يوم</p>
          {days.length > 7 && (
            <label className="mb-3 block">
              الأسبوع
              <select className="ms-2 rounded border border-(--color-border-soft) p-1" value={week} onChange={(event) => selectDay(Number(event.target.value) * 7)}>
                {Array.from({ length: Math.ceil(days.length / 7) }, (_, number) => (
                  <option key={number} value={number}>{number + 1}</option>
                ))}
              </select>
            </label>
          )}
          {days.slice(week * 7, week * 7 + 7).map((entry, position) => (
            <button key={entry.date} type="button" aria-pressed={entry.date === day.date}
              className="block w-full rounded-lg px-3 py-2 text-start hover:bg-(--color-surface-warm-2) aria-pressed:bg-(--color-surface-warm-2)"
              onClick={() => selectDay(week * 7 + position)}>
              {dayLabel(entry.date)} · {total(entry.items, catalog) ? price(total(entry.items, catalog)) : 'اختر'}
            </button>
          ))}
        </aside>
        <section>
          <h2 className="mb-4 text-2xl">{dayLabel(day.date)}</h2>
          <MealPicker items={day.items} onChange={update} catalog={catalog} formatPrice={price} />
          <p className="my-4">مجموع اليوم <strong>{price(total(day.items, catalog))}</strong></p>
          <div className="flex flex-wrap gap-3">
            {index + 1 < days.length && <Button variant="outline" onClick={() => selectDay(index + 1)}>اليوم التالي</Button>}
            <Button to={base + '/cart'} disabled={completed < days.length}>راجع سلّة الاشتراك</Button>
          </div>
        </section>
      </div>
    </SubscriptionFrame>
  )
}
