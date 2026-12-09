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
  const monthly = days.length > 7
  const months = [...new Set(days.map(entry => entry.date.slice(0, 7)))]
  const currentMonth = days[index]?.date.slice(0, 7)
  const monthIndex = months.indexOf(currentMonth)
  const visibleDays = days.filter(entry => !monthly || entry.date.startsWith(currentMonth))
  const monthTitle = monthly
    ? new Intl.DateTimeFormat('ar-SY', { month: 'long', year: 'numeric' })
        .format(new Date(currentMonth + '-01T12:00:00'))
    : ''
  const day = days[index]
  const completed = days.filter((entry) => catalog.some(meal => entry.items[meal.id] > 0)).length
  const selectDay = (next) => setQuery({ day: next }, { replace: true })

  function update(items) {
    setError(onSave(days.map((entry, position) => position === index ? { ...entry, items } : entry)) ?? '')
  }

  return (
    <SubscriptionFrame title={'اختر طبخاتك · ' + plan.title} error={error}>
      <div className="grid gap-3 sm:gap-5">
        <section aria-label="اختيار اليوم" className="rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-3 sm:p-4">
          <p className="mb-3 text-sm" role="status">اخترت طبخات {completed} من {days.length} يوم</p>
          {monthly && (
            <div className="mb-4 flex items-center justify-between gap-2">
              <Button variant="outline" disabled={monthIndex === 0}
                onClick={() => selectDay(days.findIndex(entry => entry.date.startsWith(months[monthIndex - 1])))}>
                السابق
              </Button>
              <h2 className="text-center text-base sm:text-lg">{monthTitle}</h2>
              <Button variant="outline" disabled={monthIndex === months.length - 1}
                onClick={() => selectDay(days.findIndex(entry => entry.date.startsWith(months[monthIndex + 1])))}>
                التالي
              </Button>
            </div>
          )}
          <div className={monthly ? 'grid grid-cols-7 gap-1 sm:gap-2' : 'grid auto-cols-[5.25rem] grid-flow-col gap-2 overflow-x-auto pb-1 sm:grid-flow-row sm:grid-cols-4 lg:grid-cols-7'}>
            {monthly && ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'].map(label => (
              <span key={label} className="py-1 text-center text-xs">{label}</span>
            ))}
            {(() => {
              const monthStart = new Date(currentMonth + '-01T12:00:00')
              const firstWeekday = monthStart.getDay()
              const monthLength = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0).getDate()
              const dates = monthly
                ? Array.from({ length: monthLength }, (_, n) => currentMonth + '-' + String(n + 1).padStart(2, '0'))
                : visibleDays.map(entry => entry.date)
              const dateLabel = new Intl.DateTimeFormat('ar-SY', { day: 'numeric', month: 'long' })
              const weekdayLabel = new Intl.DateTimeFormat('ar-SY', { weekday: 'long' })

              return <>
                {monthly && Array.from({ length: firstWeekday }, (_, n) => <span key={n} aria-hidden="true" />)}
                {dates.map(date => {
                  const dayIndex = days.findIndex(entry => entry.date === date)
                  const displayDate = new Date(date.slice(0, 10) + 'T12:00:00')
                  return (
                    <button key={date} type="button" aria-label={dayLabel(date)}
                      aria-pressed={date === day.date} disabled={dayIndex < 0}
                      className={`rounded-xl border border-(--color-border-soft) text-center text-sm hover:bg-(--color-surface-warm-2) aria-pressed:bg-(--color-primary) aria-pressed:text-white disabled:opacity-40 ${monthly ? 'min-h-11' : 'min-h-[76px] px-2 py-3'}`}
                      onClick={() => selectDay(dayIndex)}>
                      {monthly ? Number(date.slice(8, 10)) : <>
                        <span className="block font-semibold">{weekdayLabel.format(displayDate)}</span>
                        <span className="mt-1 block text-xs">{dateLabel.format(displayDate)}</span>
                      </>}
                    </button>
                  )
                })}
              </>
            })()}
          </div>
        </section>
        <section>
          <h2 className="mb-2 text-lg sm:mb-4 sm:text-2xl">{dayLabel(day.date)}</h2>
          <MealPicker items={day.items} onChange={update} catalog={catalog} formatPrice={price} showImages />
          <p className="my-2 sm:my-4">مجموع اليوم <strong>{price(total(day.items, catalog))}</strong></p>
          <div className="flex flex-wrap justify-end gap-3">
            {index + 1 < days.length && <Button variant="outline" onClick={() => selectDay(index + 1)}>اليوم التالي</Button>}
            <Button to={base + '/cart'} disabled={completed < days.length}>راجع سلّة الاشتراك</Button>
          </div>
        </section>
      </div>
    </SubscriptionFrame>
  )
}
