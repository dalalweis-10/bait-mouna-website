import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getWalletBalance } from '../../api/walletApi'
import { useSession } from '../../hooks/useAuth'
import { Link, useLocation } from 'react-router-dom'
import OrderSummary from '../checkout/components/OrderSummary/OrderSummary'
import WalletTransactions from './components/WalletTransactions'

const quickAmounts = [25000, 50000, 100000]
const formatAmount = (value) => `${Number(value).toLocaleString('en-US')} SYP`

const cardClass =
  'rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5 md:p-6'

const buttonClass =
  'min-h-11 w-full rounded-full bg-(--color-primary) px-5 text-(--color-on-primary) hover:bg-(--color-primary-dark) disabled:opacity-60'

export default function WalletPage() {
  const { pathname, state } = useLocation()
  const session = useSession()
  const userId = session?.user.id
  const wallet = useQuery({
    queryKey: ['wallet-balance', userId],
    queryFn: ({ signal }) => getWalletBalance(signal),
    enabled: userId != null,
    gcTime: 0,
    retry: false,
  })
  const draft = state?.orderDraft
  const hasOrder = Boolean(draft?.items?.length)
  const [amount, setAmount] = useState('')
  const [reviewAmount, setReviewAmount] = useState(null)

  function updateAmount(value) {
    setAmount(value)
    setReviewAmount(null)
  }

  return (
    <div dir="rtl" className="bg-(--color-background) py-8 text-(--color-text) md:py-12">
      <div className="container">
        {hasOrder && (
          <Link
            to="/checkout"
            state={{ orderDraft: draft, paymentMethod: 'WALLET', delivery: state?.delivery }}
            replace
            className="text-(--color-primary) underline"
          >
            الرجوع لتأكيد الطلب
          </Link>
        )}

        <h1 className="mb-6 mt-3 font-heading text-3xl md:text-5xl">محفظتي</h1>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)]">
          <div className="grid gap-5">
            <section aria-labelledby="wallet-balance" className={cardClass}>
              <h2 id="wallet-balance" className="font-heading text-2xl">الرصيد الحالي</h2>
              {!session ? (
                <p className="mt-2 text-(--color-text-secondary)">
                  <Link to="/login" className="underline">سجّلوا الدخول</Link> لعرض رصيد المحفظة.
                </p>
              ) : wallet.isPending ? (
                <p role="status" className="mt-2 text-(--color-text-secondary)">جارٍ تحميل الرصيد…</p>
              ) : wallet.isError ? (
                <div className="mt-2 grid justify-items-start gap-2">
                  <p role="alert">تعذّر تحميل الرصيد.</p>
                  <button type="button" className="text-(--color-primary) underline"
                    onClick={() => wallet.refetch()} disabled={wallet.isFetching}>
                    إعادة المحاولة
                  </button>
                </div>
              ) : (
                <p className="mt-2 text-2xl font-bold text-(--color-primary)">
                  <bdi dir="ltr">{formatAmount(wallet.data)}</bdi>
                </p>
              )}
            </section>

            {session && pathname === '/wallet' && (
              <WalletTransactions key={userId} userId={userId} cardClass={cardClass} formatAmount={formatAmount} />
            )}

            <section aria-labelledby="wallet-top-up" className={cardClass}>
              <h2 id="wallet-top-up" className="mb-4 font-heading text-2xl">شحن المحفظة</h2>

              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  setReviewAmount(Number(amount))
                }}
              >
                <div role="group" aria-label="مبالغ الشحن السريع" className="mb-4 flex flex-wrap gap-2">
                  {quickAmounts.map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={amount === String(value)}
                      onClick={() => updateAmount(String(value))}
                      className="min-h-11 rounded-full border border-(--color-border) px-4 aria-pressed:bg-(--color-primary) aria-pressed:text-(--color-on-primary)"
                    >
                      <bdi dir="ltr">{formatAmount(value)}</bdi>
                    </button>
                  ))}
                </div>

                <label className="mb-4 grid gap-2">
                  مبلغ الشحن بالليرة السورية
                  <input
                    type="number"
                    inputMode="numeric"
                    min="1"
                    step="1"
                    required
                    value={amount}
                    onChange={(event) => updateAmount(event.target.value)}
                    className="min-h-11 w-full rounded-lg border border-(--color-border) bg-(--color-surface) px-3 py-2"
                  />
                </label>

                <button type="submit" className={buttonClass}>مراجعة الشحن</button>
              </form>

              {reviewAmount !== null && (
                <div className="mt-4 rounded-lg bg-(--color-background-alt) p-4">
                  <p role="status">مبلغ الشحن المختار: <bdi dir="ltr">{formatAmount(reviewAmount)}</bdi></p>
                  <button
                    type="button"
                    disabled
                    aria-describedby="top-up-status"
                    className={`${buttonClass} mt-3`}
                  >
                    تأكيد الشحن
                  </button>
                  <p id="top-up-status" className="mt-2 text-sm text-(--color-text-secondary)">
                    تأكيد الشحن بيتفعّل بعد ربط خدمة المحفظة.
                  </p>
                </div>
              )}
            </section>
          </div>

          {hasOrder && (
            <aside className="grid gap-4">
              <OrderSummary items={draft.items} occasion={draft.occasion} gift={draft.giftOption} />

              <section aria-labelledby="wallet-order-payment" className={cardClass}>
                <h2 id="wallet-order-payment" className="font-heading text-2xl">
                  دفع الطلب بالمحفظة
                </h2>
                <p id="wallet-payment-status" className="my-3 text-(--color-text-secondary)">
                  المبلغ المستحق بيظهر بعد تسعير الطلب.
                </p>
                <button
                  type="button"
                  disabled
                  aria-describedby="wallet-payment-status"
                  className={buttonClass}
                >
                  تأكيد دفع الطلب
                </button>
              </section>
            </aside>
          )}
        </div>
      </div>
    </div>
  )
}