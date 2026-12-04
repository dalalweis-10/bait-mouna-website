import { useState } from 'react'
import { dateFromToday, editable, pricing, total } from './subscriptionData'

const key = 'mouneh:subscriptions-preview:v2'

function read() {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? { balance: 30000, drafts: {}, records: [] }
  } catch {
    return { balance: 30000, drafts: {}, records: [] }
  }
}

export default function useSubscriptionDemo() {
  const [state, setState] = useState(read)

  function save(next) {
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setState(next)
    } catch {
      return 'تعذّر حفظ الاشتراك في المتصفح.'
    }
  }

  function saveDraft(plan, days) {
    const current = read()
    return save({ ...current, drafts: { ...current.drafts, [plan]: days } })
  }

  function confirm(plan) {
    const current = read()
    const days = current.drafts[plan]
    if (!days?.length || days[0].date <= dateFromToday() || days.some((day) => !total(day.items))) {
      return { error: 'اختر طبخة واحدة على الأقل لكل يوم من الأيام القادمة.' }
    }
    const { due } = pricing(days)
    if (due > current.balance) return { error: 'رصيد المحفظة غير كافٍ لتأكيد الاشتراك.' }

    const id = crypto.randomUUID()
    const drafts = { ...current.drafts }
    delete drafts[plan]
    const records = [{ id, plan, days, paid: due }, ...current.records]
    const error = save({ balance: current.balance - due, drafts, records })
    return error ? { error } : { id }
  }

  function updateDay(id, date, items, quotedDifference) {
    const current = read()
    const record = current.records.find((entry) => entry.id === id)
    const oldDay = record?.days.find((day) => day.date === date)
    if (!oldDay || !editable(date)) return 'انتهت مهلة تعديل هذا اليوم.'
    if (!total(items)) return 'اختر طبخة واحدة على الأقل.'
    const difference = total(items) - total(oldDay.items)
    if (difference !== quotedDifference) return 'تغيّر فرق السعر. ارجع إلى التفاصيل وابدأ التعديل من جديد.'
    if (difference > current.balance) return 'رصيد المحفظة غير كافٍ لتغطية الفرق.'

    const days = record.days.map((day) => day.date === date ? { date, items } : day)
    return save({
      ...current,
      balance: current.balance - difference,
      records: current.records.map((entry) => entry.id === id ? { ...entry, days, paid: entry.paid + difference } : entry),
    })
  }

  return { state, saveDraft, confirm, updateDay }
}
