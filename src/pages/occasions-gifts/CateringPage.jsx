import { useMutation, useQuery } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getCateringCatalog } from '../../api/occasionsGiftsApi'
import { requestOccasionQuote } from '../../api/ordersApi'
import { useSession } from '../../hooks/useAuth'

const occasionTypes = ['زفاف', 'تخرّج', 'عيد ميلاد', 'تجمّع عائلي', 'أخرى']

const panelClass =
  'rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5'

const fieldClass =
  'min-h-11 w-full rounded-lg border border-(--color-border) bg-(--color-surface) px-3 py-2'

const buttonClass =
  'inline-flex min-h-11 items-center justify-center rounded-full bg-(--color-primary) px-4 text-(--color-on-primary) hover:bg-(--color-primary-dark)'

function earliestEventDate() {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return [date.getFullYear(), month, day].join('-')
}

export default function CateringPage() {
  const navigate = useNavigate()
  const session = useSession()
  const sending = useRef(false)
  const [sendError, setSendError] = useState('')
  const quote = useMutation({ mutationFn: requestOccasionQuote, retry: false })
  const [category, setCategory] = useState('all')
  const [quantities, setQuantities] = useState({})
  const [occasionType, setOccasionType] = useState('')
  const [customType, setCustomType] = useState('')
  const [eventDate, setEventDate] = useState('')

  const { data: cateringItems = [], isPending, isError, refetch } = useQuery({
    queryKey: ['catering-catalog'],
    queryFn: ({ signal }) => getCateringCatalog(signal),
    retry: false,
  })
  const cateringCategories = new Map([
    ['all', 'الكل'],
    ...cateringItems.map(item => [item.category, item.categoryLabel]),
  ])
  const activeCategory = cateringCategories.has(category) ? category : 'all'
  const visibleItems = cateringItems.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory,
  )
  const selectedItems = cateringItems.filter((item) => quantities[item.id] > 0)

  async function submitOccasion(event) {
    event.preventDefault()
    if (!session || sending.current || !selectedItems.length) return
    setSendError('')
    if (!eventDate || eventDate < earliestEventDate()) {
      setSendError('اختاروا تاريخ المناسبة من بكرا وطالع.')
      return
    }

    const items = selectedItems.map(({ id, itemId, boxId }) => ({
      ...(itemId != null ? { itemId: Number(itemId) } : { boxId: Number(boxId) }),
      quantity: quantities[id],
    }))
    if (items.length > 50 || items.some(({ itemId, boxId, quantity }) => {
      const id = itemId ?? boxId
      return !Number.isInteger(id) || id < 1 || id > 2147483647
        || !Number.isInteger(quantity) || quantity < 1 || quantity > 100000
    })) {
      setSendError('تحقّقوا من الأصناف والكميات المختارة.')
      return
    }

    sending.current = true
    try {
      await quote.mutateAsync({ items, eventDate })
      navigate('/occasions/requests', { replace: true, state: { quoteSent: true } })
    } catch (error) {
      const message = error.response?.data?.message
      if (/event date must be in the future/i.test(String(message))) {
        setSendError('اختاروا تاريخ المناسبة من بكرا وطالع.')
        return
      }
      setSendError(Array.isArray(message) ? message.join(' ')
        : typeof message === 'string' ? message
          : 'تعذّر تأكيد الاستلام. تحقّقوا من طلبات المناسبات قبل إعادة الإرسال.')
    } finally {
      sending.current = false
    }
  }

  function updateQuantity(id, change) {
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(0, (current[id] ?? 0) + change),
    }))
  }

  return (
    <div dir="rtl" className="bg-(--color-background) py-8 text-(--color-text) md:py-12">
      <div className="container">
        <Link to="/occasions" className="text-(--color-primary) underline">
          المناسبات والهدايا
        </Link>

        <h1 className="mt-4 font-heading text-3xl md:text-5xl">طلبات المناسبات</h1>
        <p className="mb-6 mt-2 text-(--color-text-secondary)">
          اختاروا أصناف الضيافة وحدّدوا الكمية لكل صنف.
        </p>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-labelledby="catering-items-title">
            <h2 id="catering-items-title" className="mb-3 font-heading text-2xl">
              اختاروا أصناف الطلب
            </h2>

            <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="تصفية الأصناف">
              {Array.from(cateringCategories, ([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={activeCategory === id}
                  onClick={() => setCategory(id)}
                  className={activeCategory === id ? buttonClass : 'min-h-11 rounded-full border border-(--color-border) px-4'}
                >
                  {label}
                </button>
              ))}
            </div>

            {isPending && <p role="status">جارٍ تحميل الأصناف…</p>}
            {isError && (
              <div className="grid justify-items-start gap-2">
                <p role="alert">تعذّر تحميل أصناف المناسبات.</p>
                <button type="button" className={buttonClass} onClick={() => refetch()}>إعادة المحاولة</button>
              </div>
            )}
            {!isPending && !isError && !cateringItems.length && <p>ما في أصناف متاحة حالياً.</p>}

            <div className="grid gap-3 sm:grid-cols-2">
              {visibleItems.map((item) => (
                <article key={item.id} className={panelClass}>
                  <h3 className="font-heading text-xl">{item.name}</h3>
                  <p className="mb-3 text-(--color-text-secondary)">{item.unit}</p>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      className={buttonClass}
                      aria-label={`زيادة كمية ${item.name}`}
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                    <span aria-live="polite">{quantities[item.id] ?? 0}</span>
                    <button
                      type="button"
                      disabled={!quantities[item.id]}
                      aria-label={`تقليل كمية ${item.name}`}
                      onClick={() => updateQuantity(item.id, -1)}
                      className="min-h-11 min-w-11 rounded-full border border-(--color-border) disabled:opacity-40"
                    >
                      −
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <form
            className={panelClass}
            onSubmit={submitOccasion}
          >
            <h2 className="mb-4 font-heading text-2xl">تفاصيل المناسبة</h2>

            <label className="mb-3 grid gap-1">
              نوع المناسبة
              <select
                required
                className={fieldClass}
                value={occasionType}
                onChange={(event) => setOccasionType(event.target.value)}
              >
                <option value="" disabled>اختاروا نوع المناسبة</option>
                {occasionTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>

            {occasionType === 'أخرى' && (
              <label className="mb-3 grid gap-1">
                اسم المناسبة
                <input
                  required
                  pattern=".*\S.*"
                  className={fieldClass}
                  value={customType}
                  onChange={(event) => setCustomType(event.target.value)}
                />
              </label>
            )}

            <label className="mb-5 grid gap-1">
              تاريخ المناسبة
              <input
                required
                type="date"
                min={earliestEventDate()}
                className={fieldClass}
                value={eventDate}
                onChange={(event) => setEventDate(event.target.value)}
              />
            </label>

            <h2 className="border-t border-(--color-border) pt-4 font-heading text-xl">
              الأصناف المختارة
            </h2>
            <div className="my-3" aria-live="polite">
              {selectedItems.length ? (
                <ul className="grid gap-2">
                  {selectedItems.map((item) => (
                    <li key={item.id} className="flex justify-between gap-3">
                      <span>{item.name}</span>
                      <span>{quantities[item.id]}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-(--color-text-secondary)">اختاروا صنف واحد على الأقل.</p>
              )}
            </div>

            <button type="submit" disabled={!session || !selectedItems.length || quote.isPending} className={`${buttonClass} w-full disabled:opacity-40`}>
              {quote.isPending ? 'جارٍ الإرسال…' : 'إرسال طلب المناسبة'}
            </button>

            {!session && <p className="mt-2">سجّلوا الدخول بحساب الزبون قبل الإرسال.</p>}
            {sendError && <p role="alert" className="mt-2">{sendError}</p>}
          </form>
        </div>
      </div>
    </div>
  )
}