import { useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useSession } from '../../hooks/useAuth'
import { useCreateSubscription, useSubscriptionAddresses } from '../../hooks/useSubscriptions'
import Button from '../../components/common/Button'
import SubscriptionAddress from './components/SubscriptionAddress'
import SubscriptionFrame from './components/SubscriptionFrame'
import Schedule from './components/SubscriptionSchedule'
import { earliestSubscriptionDate, subscriptionPrice, total } from './subscriptionData'

export default function SubscriptionCheckoutPage({ base, datesShifted, days, catalog, payment, planId, onSaved }) {
  const session = useSession()
  const navigate = useNavigate()
  const [paymentTarget, setPaymentTarget] = useState(null)
  const create = useCreateSubscription(session?.user.id)
  const { addresses, addAddress } = useSubscriptionAddresses(session?.user.id)
  const [addressChoice, setAddressChoice] = useState(null)
  const submitting = useRef(false)
  const [unverified, setUnverified] = useState(false)
  const [datesExpired, setDatesExpired] = useState(false)
  const serverMessage = create.error?.response?.data?.message
  const needsNewDates = datesExpired || [serverMessage].flat().some(message =>
    typeof message === 'string' && /at least 24 hours in the future/i.test(message))

  const currentChoice = addressChoice?.userId === session?.user.id ? addressChoice : null
  const panel = currentChoice?.panel ?? null
  const savedAddresses = (addresses.data ?? []).filter(({ id }) =>
    Number.isInteger(id) && id > 0 && id <= 2147483647)
  const selectedAddress = savedAddresses.find(address => address.id === currentChoice?.id)
    ?? savedAddresses.find(address => address.isDefault)
    ?? (savedAddresses.length === 1 ? savedAddresses[0] : null)
  const addressReady = addresses.isSuccess && selectedAddress && !panel && !addAddress.isPending

  if (paymentTarget) return <Navigate to={paymentTarget} replace />

  if (payment || days.some(day => !Object.keys(day.items).length)) {
    return <Navigate to={base + (payment ? '/cart' : '/meals')} replace />
  }

  function setAddressPanel(nextPanel) {
    setAddressChoice({ userId: session.user.id, id: currentChoice?.id, panel: nextPanel })
  }

  function selectAddress(id) {
    setAddressChoice({ userId: session.user.id, id, panel: null })
  }

  function save() {
    if (!session || !addressReady || submitting.current || unverified) return
    if (days.some(day => day.date < earliestSubscriptionDate())) {
      setDatesExpired(true)
      return
    }
    submitting.current = true
    create.mutate({
      planType: planId === 'week' ? 'WEEKLY' : 'MONTHLY',
      addressId: selectedAddress.id,
      days: days.map(({ date, items }) => ({
        date,
        items: Object.entries(items).map(([id, quantity]) => ({ itemId: Number(id), quantity })),
      })),
    }, {
      onSuccess: (result) => {
        const id = String((result?.data ?? result)?.id ?? '')
        if (!/^[1-9][0-9]*$/.test(id)) {
          setUnverified(true)
          return
        }
        setPaymentTarget('/wallet?subscriptionId=' + id)
        onSaved()
      },
      onSettled: () => { submitting.current = false },
    })
  }

  const subtotal = days.reduce((sum, day) => sum + total(day.items, catalog), 0)
  const discount = Math.round(subtotal / 10)

  return (
    <SubscriptionFrame title="سلّة الاشتراك" back={base + '/meals'}>
      <div className="grid gap-5">
        <section className="rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-5">
          {datesShifted && (
            <p role="status" className="mb-4 text-sm">
              حُدّث موعد البداية ليفصل بين اليوم الأول والآن ٢٤ ساعة على الأقل. راجع التواريخ الجديدة أدناه.
            </p>
          )}
          <Schedule days={days} catalog={catalog} formatPrice={subscriptionPrice}
            editLink={(_, index) => base + '/meals?day=' + index} />
        </section>
        <section className="grid gap-3 rounded-xl border border-(--color-border-soft) bg-(--color-surface) p-5">
          <h2 className="text-xl">ملخّص الاشتراك</h2>
          <dl className="grid gap-2 border-t border-(--color-border-soft) pt-3">
            <div className="flex justify-between gap-3"><dt>مجموع الطبخات</dt><dd><bdi>{subscriptionPrice(subtotal)}</bdi></dd></div>
            <div className="flex justify-between gap-3"><dt>حسم ١٠٪</dt><dd><bdi>{subscriptionPrice(discount)}</bdi></dd></div>
            <div className="mt-2 flex justify-between gap-3 border-t border-(--color-border-soft) pt-3 font-bold text-(--color-primary)"><dt>المبلغ التقديري</dt><dd><bdi>{subscriptionPrice(subtotal - discount)}</bdi></dd></div>
          </dl>

          {session && <SubscriptionAddress key={session.user.id} addresses={addresses}
            addAddress={addAddress} rows={savedAddresses} selected={selectedAddress}
            panel={panel} setPanel={setAddressPanel} onSelect={selectAddress}
            disabled={create.isPending || unverified} />}

          {session ? (
            <Button onClick={save} className="justify-self-end" disabled={create.isPending || unverified || !addressReady || needsNewDates}>
              {create.isPending ? 'جارٍ حفظ الاشتراك…' : 'تابع إلى المحفظة'}
            </Button>
          ) : <Button className="w-fit justify-self-end" onClick={() => navigate('/login', {
            state: { returnTo: base + '/cart' },
          })}>سجّل الدخول لحفظ الاشتراك</Button>}

          {needsNewDates && (
            <>
              <p role="alert">يجب أن يبدأ الاشتراك بعد ٢٤ ساعة على الأقل. راجع الجدول بعد تحديث التواريخ.</p>
              <Button variant="outline" to={base + '/meals'}>راجع مواعيد الطبخات</Button>
            </>
          )}
          {create.isError && !needsNewDates && <p role="alert">
            {(typeof create.error.response?.data?.message === 'string' && create.error.response.data.message) || 'تعذّر حفظ الاشتراك. راجع قائمة اشتراكاتك قبل إعادة المحاولة.'}
          </p>}
          {unverified && <p role="status">راجع «اشتراكاتي» للتحقق من حفظ الاشتراك قبل إعادة المحاولة.</p>}
          {(unverified || (create.isError && !needsNewDates)) && <Button to="/subscriptions/mine" variant="outline">عرض اشتراكاتي</Button>}
          <p className="text-sm">سيُعرض مبلغ الدفع في صفحة المحفظة.</p>
        </section>
      </div>
    </SubscriptionFrame>
  )
}
