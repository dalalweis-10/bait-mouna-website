import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/common/Button'
import { useConfirmSubscription, useSubscription } from '../../hooks/useSubscriptions'
import { useWalletTransactions } from '../../hooks/useWallet'
import { subscriptionTitle } from '../subscriptions/subscriptionLabels'

const cardClass = 'grid gap-4 rounded-2xl border border-(--color-border-soft) bg-(--color-surface) p-5 sm:p-6'
const outlineClass = 'min-h-11 rounded-xl border border-(--color-border-soft) px-4 hover:bg-(--color-surface-warm-2) disabled:opacity-50'
const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const dateFormatter = new Intl.DateTimeFormat('ar-SY', { dateStyle: 'medium', timeZone: 'Asia/Damascus' })
const types = new Map([
  ['DEPOSIT', 'إيداع'],
  ['WITHDRAWAL', 'سحب'],
  ['HOLD', 'حجز مبلغ'],
  ['RELEASE', 'فكّ الحجز'],
  ['PAYMENT', 'دفعة'],
  ['REFUND', 'استرداد'],
])

export function readAmount(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || !value.trim())) return null
  const amount = Math.round(Number(value) * 100)
  return Number.isSafeInteger(amount) ? amount : null
}

export function formatAmount(amount) {
  return amount === null ? '—' : numberFormatter.format(amount / 100) + ' SYP'
}

export function WalletTransactions({ userId }) {
  const [page, setPage] = useState(1)
  const query = useWalletTransactions(userId, page)

  return (
    <section className={cardClass} aria-labelledby="wallet-transactions">
      <h2 id="wallet-transactions" className="font-heading text-2xl">سجلّ العمليات</h2>
      {query.isPending && <p role="status">جارٍ تحميل العمليات…</p>}
      {query.isError && <p role="alert">تعذّر تحميل سجلّ العمليات. <Button variant="outline" className={outlineClass} onClick={() => query.refetch()}>أعد المحاولة</Button></p>}
      {query.data?.rows.length === 0 && <p>لا توجد عمليات في هذه الصفحة.</p>}
      {query.data?.rows.length > 0 && (
        <ul className="divide-y divide-(--color-border-soft)">
          {query.data.rows.map((row, index) => {
            const date = row.createdAt ? new Date(row.createdAt) : null
            return (
              <li key={row.id ?? index} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-semibold">{types.get(row.type) ?? 'عملية بالمحفظة'}</p>
                  {date && Number.isFinite(date.getTime()) && <p className="text-sm">{dateFormatter.format(date)}</p>}
                </div>
                <bdi dir="ltr" className="shrink-0 font-semibold">{formatAmount(readAmount(row.amount))}</bdi>
              </li>
            )
          })}
        </ul>
      )}
      {(page > 1 || query.data?.hasNext) && (
        <div className="flex gap-2">
          <Button variant="outline" className={outlineClass} disabled={page === 1} onClick={() => setPage(page - 1)}>السابق</Button>
          <Button variant="outline" className={outlineClass} disabled={!query.data?.hasNext} onClick={() => setPage(page + 1)}>التالي</Button>
        </div>
      )}
    </section>
  )
}

export function WalletSubscriptionPayment({ userId, id, wallet, balance }) {
  const navigate = useNavigate()
  const subscription = useSubscription(userId, id)
  const confirm = useConfirmSubscription(userId, id)
  const submitting = useRef(false)
  const [uncertain, setUncertain] = useState(false)
  const record = subscription.data
  const details = '/subscriptions/mine/' + id
  const due = readAmount(record?.price)
  const hasAmounts = due !== null && due >= 0 && balance !== null
  const awaitingPayment = record?.status === 'PENDING'
  const canPay = awaitingPayment && hasAmounts && balance >= due &&
    !subscription.isFetching && !subscription.isError && !wallet.isFetching && !wallet.isError &&
    !confirm.isPending && !uncertain

  function pay() {
    if (!canPay || submitting.current) return
    submitting.current = true
    confirm.mutate(undefined, {
      onSuccess: () => navigate(details, { replace: true }),
      onError: (error) => {
        if (!error.response || error.response.status >= 500) setUncertain(true)
        subscription.refetch()
        wallet.refetch()
      },
      onSettled: () => { submitting.current = false },
    })
  }

  return (
    <section className={cardClass} aria-labelledby="wallet-subscription">
      <h2 id="wallet-subscription" className="font-heading text-2xl">دفع الاشتراك</h2>
      {subscription.isPending && <p role="status">جارٍ تحميل الاشتراك…</p>}
      {subscription.isError && <p role="alert">تعذّر تحميل الاشتراك. <Button variant="outline" className={outlineClass} onClick={() => subscription.refetch()}>أعد المحاولة</Button></p>}
      {record && <p>{subscriptionTitle(record)}</p>}
      {record && !awaitingPayment && <p>هذا الاشتراك لا ينتظر الدفع.</p>}
      {awaitingPayment && (
        <>
          <dl className="grid gap-3 border-y border-(--color-border-soft) py-3">
            <div className="flex justify-between gap-2">
              <dt>المبلغ المستحق</dt><dd><bdi dir="ltr">{formatAmount(due)}</bdi></dd>
            </div>
            {hasAmounts && balance >= due && (
              <div className="flex justify-between gap-2">
                <dt>الرصيد بعد الدفع</dt><dd><bdi dir="ltr">{formatAmount(balance - due)}</bdi></dd>
              </div>
            )}
          </dl>
          {!wallet.isPending && !wallet.isError && !hasAmounts && <p role="alert">تعذّر التحقق من رصيد المحفظة أو مبلغ الاشتراك.</p>}
          {hasAmounts && balance < due && <p role="alert">رصيد المحفظة غير كافٍ لإتمام الدفع.</p>}
          {confirm.isError && <p role="alert">{uncertain
            ? 'تعذّر التحقق من نتيجة الدفع. راجع تفاصيل الاشتراك قبل إعادة المحاولة.'
            : 'تعذّر تأكيد الدفع. راجع الرصيد وحالة الاشتراك.'}</p>}
          <Button onClick={pay} disabled={!canPay} className="min-h-11 rounded-xl bg-(--color-primary) px-4 font-semibold text-white hover:bg-(--color-primary-dark) disabled:opacity-50">
            {confirm.isPending ? 'جارٍ تأكيد الدفع…' : 'ادفع وأكّد الاشتراك'}
          </Button>
        </>
      )}
      <Button to={details} variant="outline" className={outlineClass + ' justify-self-start'}>تفاصيل الاشتراك</Button>
    </section>
  )
}
