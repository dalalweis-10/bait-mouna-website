export const plans = {
  week: { days: 7, title: 'الاشتراك الأسبوعي' },
  month: { days: 30, title: 'الاشتراك الشهري' },
}

export const meals = [
  { id: 'kibbeh', name: 'كبة مقلية', price: 600 },
  { id: 'maqluba', name: 'مقلوبة بالدجاج', price: 850 },
  { id: 'yalanji', name: 'يالنجي', price: 500 },
  { id: 'ouzi', name: 'أوزي باللحم', price: 950 },
  { id: 'fasolia', name: 'فاصوليا بالزيت', price: 450 },
  { id: 'mjadara', name: 'مجدرة بالبرغل', price: 400 },
]

const money = new Intl.NumberFormat('ar-SY', {
  style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol',
})
const calendar = new Intl.DateTimeFormat('ar-SY', {
  weekday: 'long', month: 'long', day: 'numeric',
})

export const price = (cents) => money.format(cents / 100)
export const dayLabel = (date) => calendar.format(new Date(date + 'T12:00:00'))
export const editable = (date) => new Date(date + 'T00:00:00').getTime() - Date.now() >= 86400000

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

export function total(items, catalog = meals) {
  return catalog.reduce((sum, meal) => sum + meal.price * (items[meal.id] ?? 0), 0)
}

export function pricing(days) {
  const subtotal = days.reduce((sum, day) => sum + total(day.items), 0)
  const discount = Math.round(subtotal / 10)
  return { subtotal, discount, due: subtotal - discount }
}
