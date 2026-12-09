import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ShippingItemCard from './components/ShippingItemCard/ShippingItemCard'
import { formatShippingPhone, getShippingShops, shippingPhonePrefixes } from '../../api/internationalShippingApi'
import { shippingCountries } from './data/shippingItems'

const fieldClass =
  'min-h-11 w-full rounded-lg border border-(--color-border-soft) bg-(--color-surface) px-3 py-2'

export default function InternationalOrdersPage() {
  const navigate = useNavigate()
  const [shopId, setShopId] = useState('')
  const [quantities, setQuantities] = useState({})
  const [countryCode, setCountryCode] = useState('')
  const [showRecipient, setShowRecipient] = useState(false)
  const [phoneError, setPhoneError] = useState('')
  const phonePrefix = shippingPhonePrefixes[countryCode]

  const { data: shippingShops = [], isPending, isError, refetch } = useQuery({
    queryKey: ['international-shipping-shops'],
    queryFn: ({ signal }) => getShippingShops(signal),
    retry: false,
  })
  const shop = shippingShops.find(entry => entry.id === shopId)
  const items = (shop?.items ?? [])
    .filter(item => quantities[item.id] > 0)
    .map(item => ({ ...item, quantity: quantities[item.id], unit: 'قطعة' }))
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)


  function changeShop(nextShopId) {
    if (itemCount && !window.confirm('تغيير الجدّة رح يفرّغ الأصناف المختارة. متابعة؟')) return

    setShopId(nextShopId)
    setQuantities({})
  }

  function changeQuantity(id, amount) {
    setQuantities(current => ({
      ...current,
      [id]: Math.max(0, (current[id] ?? 0) + amount),
    }))
  }

  function reviewOrder(event) {
    event.preventDefault()
    if (!items.length || !countryCode || !showRecipient) return

    const fields = new FormData(event.currentTarget)
    const country = shippingCountries.find(entry => entry.code === fields.get('country'))
    if (!country) return
    const recipientPhone = formatShippingPhone(fields.get('recipientPhone'), country.code)
    if (!recipientPhone) {
      setPhoneError('اكتبوا رقم مستلم صالح برمز دولة الوجهة.')
      return
    }
    setPhoneError('')

    navigate('/checkout', {
      state: {
        orderDraft: {
          items,
          internationalShipping: {
            shopId,
            shopName: shop.name,
            countryCode: country.code,
            countryName: country.name,
            city: fields.get('city').trim(),

          },
        },
        delivery: {
          recipientName: fields.get('recipientName').trim(),
          recipientPhone,
          address: fields.get('address').trim(),
        },
      },
    })
  }

  return (
    <div dir="rtl" className="bg-(--color-background) py-8 text-(--color-text) md:py-12">
      <div className="container">
        <h1 className="font-heading text-3xl leading-tight md:text-5xl">الشحن الدولي</h1>
        <p className="mb-7 mt-2 text-(--color-text-secondary)">
          اختاروا منتجات المونة من متجر جدّة واحدة وحدّدوا وجهة الشحن.
        </p>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)]">
          <section aria-labelledby="shipping-items">
            <label className="mb-5 grid max-w-sm gap-2">
              متجر الجدّة
              <select value={shopId} onChange={event => changeShop(event.target.value)} disabled={!shippingShops.length} className={fieldClass}>
                <option value="" disabled>اختاروا الجدّة</option>
                {shippingShops.map(entry => (
                  <option key={entry.id} value={entry.id}>{entry.name}</option>
                ))}
              </select>
            </label>

            <h2 id="shipping-items" className="mb-3 font-heading text-2xl">المنتجات المتاحة للشحن</h2>
            {isPending ? (
              <p role="status">جارٍ تحميل المنتجات المتاحة للشحن…</p>
            ) : isError ? (
              <div className="grid justify-items-start gap-2">
                <p role="alert">تعذّر تحميل منتجات الشحن.</p>
                <button type="button" className="text-(--color-primary) underline" onClick={() => refetch()}>إعادة المحاولة</button>
              </div>
            ) : !shippingShops.length ? (
              <p>ما في منتجات متاحة للشحن حالياً.</p>
            ) : shop ? (
              <div className="stagger-grid grid grid-cols-2 gap-3 sm:grid-cols-3">
                {shop.items.map(item => (
                  <ShippingItemCard
                    key={item.id}
                    item={item}
                    quantity={quantities[item.id] ?? 0}
                    onChange={amount => changeQuantity(item.id, amount)}
                  />
                ))}
              </div>
            ) : (
              <p className="rounded-lg border border-(--color-border-soft) p-5 text-(--color-text-secondary)">
                اختاروا متجر الجدّة حتى تظهر منتجاته.
              </p>
            )}
          </section>

          <form onSubmit={reviewOrder} className="grid min-w-0 gap-4 rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) p-5">
            <h2 className="font-heading text-2xl">بيانات الشحن</h2>

            <label className="grid gap-1">
              دولة الوجهة
              <select name="country" required value={countryCode} onChange={event => { setCountryCode(event.target.value); setPhoneError('') }} className={fieldClass}>
                <option value="" disabled>اختاروا الدولة</option>
                {shippingCountries.map(country => (
                  <option key={country.code} value={country.code}>{country.name}</option>
                ))}
              </select>
            </label>

            {countryCode && (
              <div className="grid gap-4">
                <label className="grid gap-1">
                  المدينة
                  <input name="city" required pattern=".*\S.*" autoComplete="address-level2" className={fieldClass} />
                </label>
    
                <label className="grid gap-1">
                  العنوان
                  <input name="address" required pattern=".*\S.*" autoComplete="street-address" className={fieldClass} />
                </label>

                <label className="flex h-11 cursor-pointer items-center justify-between gap-3 rounded-xl border border-(--color-border-soft) px-3 text-sm font-semibold">
                  <input type="checkbox" role="switch" checked={showRecipient}
                    onChange={event => setShowRecipient(event.target.checked)} className="peer sr-only" />
                  بيانات المستلم
                  <span aria-hidden="true" className="relative h-6 w-11 shrink-0 rounded-full bg-(--color-border) after:absolute after:start-1 after:top-1 after:size-4 after:rounded-full after:bg-(--color-surface) after:transition-all peer-checked:bg-(--color-primary) peer-checked:after:start-6 peer-focus-visible:ring-2 peer-focus-visible:ring-(--color-primary)" />
                </label>

                <div className={showRecipient ? 'grid gap-4' : 'hidden'}>
                  <label className="grid gap-1">
                    اسم المستلم
                    <input name="recipientName" required pattern=".*\S.*" autoComplete="name" className={fieldClass} />
                  </label>
      
                  <label className="grid gap-1">
                    رقم هاتف المستلم
                    <div dir="ltr" className="flex items-center gap-2">
                      {phonePrefix && <span className="shrink-0 rounded-lg bg-(--color-surface-warm-2) px-3 py-2 font-semibold">{phonePrefix}</span>}
                      <input name="recipientPhone" type="tel" required autoComplete="tel-national"
                        className={fieldClass} onChange={() => setPhoneError('')} />
                    </div>
                    {phoneError && <span role="alert" className="text-sm">{phoneError}</span>}
                  </label>
                </div>
              </div>
            )}

            <div className="grid gap-2 border-t border-(--color-border-soft) pt-4">
              <h2 className="font-heading text-xl">ملخّص الشحن</h2>
              <p aria-live="polite">{itemCount} قطعة</p>
              <p className="text-sm text-(--color-text-secondary)">بتراجعوا تفاصيل الوجهة والأصناف قبل تأكيد الطلب.</p>
              <p className="text-sm text-(--color-text-secondary)">الجدة بترفق وصفة مكتوبة مع الطلب.</p>
            </div>

            <button type="submit" disabled={!itemCount || !countryCode || !showRecipient} className="min-h-11 rounded-full bg-(--color-primary) px-4 text-(--color-on-primary) hover:bg-(--color-primary-dark) disabled:opacity-50">
              متابعة لتأكيد الطلب
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
