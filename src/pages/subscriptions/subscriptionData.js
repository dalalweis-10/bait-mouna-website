export const plans = {
  week: { days: 7, title: 'الاشتراك الأسبوعي' },
  month: { days: 30, title: 'الاشتراك الشهري' },
}

const calendar = new Intl.DateTimeFormat('ar-SY', {
  weekday: 'long', month: 'long', day: 'numeric',
})

export const dayLabel = (date) => calendar.format(new Date(date + 'T12:00:00'))

export function dateFromToday(offset = 0) {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 10)
}

const dayInMs = 86_400_000

export function earliestSubscriptionDate(now = Date.now()) {
  const cutoff = now + dayInMs
  return new Date(Math.ceil(cutoff / dayInMs) * dayInMs).toISOString().slice(0, 10)
}

export function makeDays(length, firstDate = earliestSubscriptionDate()) {
  const start = Date.parse(firstDate)
  return Array.from({ length }, (_, index) => ({
    date: new Date(start + index * dayInMs).toISOString().slice(0, 10),
    items: {},
  }))
}

const syp = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
export const subscriptionPrice = (amount) => syp.format(amount / 100) + ' SYP'

export function total(items, catalog) {
  return catalog.reduce((sum, meal) => sum + meal.price * (items[meal.id] ?? 0), 0)
}
