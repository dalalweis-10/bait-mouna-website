import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import SubscriptionFrame from './components/SubscriptionFrame'
import MealPicker from './components/SubscriptionMealPicker'
import { dayLabel, editable, price, total } from './subscriptionData'

export default function SubscriptionEditPage({ record, day, demo }) {
  const navigate = useNavigate()
  const [items, setItems] = useState(day.items)
  const [preview, setPreview] = useState(false)
  const [error, setError] = useState('')
  const details = '/subscriptions/mine/' + record.id
  const difference = total(items) - total(day.items)
  const insufficient = difference > demo.state.balance
  const modified = Object.keys({ ...day.items, ...items }).some((id) => (day.items[id] ?? 0) !== (items[id] ?? 0))

  function confirm() {
    const failure = demo.updateDay(record.id, day.date, items, difference)
    if (failure) setError(failure)
    else navigate(details, { replace: true })
  }

  return (
    <SubscriptionFrame title={'عدّل طبخات ' + dayLabel(day.date)} back={details} error={error}>
      {!editable(day.date) ? <p>انتهت مهلة تعديل هذا اليوم.</p> : preview ? (
        <section className="grid max-w-xl gap-4 rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-5">
          <p>{difference > 0 ? 'سيُخصم ' + price(difference) + ' من المحفظة.' : difference < 0 ? 'سيُعاد ' + price(-difference) + ' إلى المحفظة.' : 'المجموع بنفس السعر.'}</p>
          {insufficient && <p role="alert" className="text-red-800">رصيد المحفظة غير كافٍ لتغطية الفرق.</p>}
          <div className="flex flex-wrap gap-3">
            <Button disabled={insufficient} onClick={confirm}>احفظ التعديل</Button>
            <Button variant="outline" onClick={() => { setError(''); setPreview(false) }}>راجع الاختيارات</Button>
          </div>
        </section>
      ) : (
        <>
          <MealPicker items={items} onChange={setItems} />
          <Button className="mt-5" disabled={!modified || !total(items)} onClick={() => setPreview(true)}>راجع فرق السعر</Button>
        </>
      )}
    </SubscriptionFrame>
  )
}
