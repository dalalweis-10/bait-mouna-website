import { useRef, useState } from 'react'
import { FiPlusCircle } from 'react-icons/fi'
import Button from '../../../components/common/Button'
import { useWalletDeposit } from '../../../hooks/useWallet'

const quickAmounts = [25000, 50000, 100000]
const formatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const formatAmount = amount => formatter.format(amount) + ' SYP'
const outlineClass = 'min-h-11 rounded-xl border border-(--color-border-soft) px-4 hover:bg-(--color-surface-warm-2) disabled:opacity-50'
const primaryClass = 'min-h-11 rounded-xl bg-(--color-primary) px-4 font-semibold text-white hover:bg-(--color-primary-dark) disabled:opacity-50'

export default function WalletTopUp({ userId, onDepositSuccess }) {
  const deposit = useWalletDeposit(userId)
  const submitting = useRef(false)
  const [amount, setAmount] = useState('')
  const [review, setReview] = useState(null)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [uncertain, setUncertain] = useState(false)
  const locked = deposit.isPending || uncertain

  function updateAmount(value) {
    setAmount(value)
    setReview(null)
    setNotice('')
    setError('')
  }

  function reviewDeposit(event) {
    event.preventDefault()
    if (locked) return
    const value = Number(amount)
    if (!/^\d+(?:\.\d{1,2})?$/.test(amount) || value < 0.01 || value > 100000) {
      setError('أدخل مبلغًا بين ٠٫٠١ و١٠٠٬٠٠٠ ليرة سورية، بمنزلتين عشريتين كحدّ أقصى.')
      return
    }
    setError('')
    setReview(value)
  }

  function confirmDeposit() {
    if (review === null || locked || submitting.current) return
    submitting.current = true
    setError('')
    deposit.mutate(review, {
      onSuccess: () => {
        onDepositSuccess?.()
        setNotice('تم شحن المحفظة بمبلغ ' + formatAmount(review))
        setAmount('')
        setReview(null)
      },
      onError: (requestError) => {
        const status = requestError.response?.status
        if (!status || status >= 500) {
          setUncertain(true)
          setError('تعذّر التحقق من نتيجة الشحن. راجع الرصيد وسجلّ العمليات قبل إعادة المحاولة.')
        } else {
          setError('تعذّر شحن المحفظة. تحقّق من المبلغ وحاول مجددًا.')
        }
      },
      onSettled: () => { submitting.current = false },
    })
  }

  return (
    <section className="grid gap-4 rounded-2xl border border-(--color-border-soft) bg-(--color-surface) p-5 sm:p-6"
      aria-labelledby="wallet-top-up">
      <h2 id="wallet-top-up" className="flex items-center gap-2 font-heading text-2xl">
        <FiPlusCircle aria-hidden="true" /> شحن المحفظة
      </h2>

      <form className="grid gap-3" onSubmit={reviewDeposit}>
        <div className="flex flex-wrap gap-2" role="group" aria-label="مبالغ مقترحة">
          {quickAmounts.map(value => (
            <button key={value} type="button" disabled={locked} aria-pressed={amount === String(value)}
              className={outlineClass + ' aria-pressed:bg-(--color-primary) aria-pressed:text-white'}
              onClick={() => updateAmount(String(value))}>
              <bdi dir="ltr">{formatAmount(value)}</bdi>
            </button>
          ))}
        </div>

        <label className="grid gap-2">
          المبلغ بالليرة السورية
          <input type="number" dir="ltr" inputMode="decimal" min="0.01" max="100000" step="0.01"
            value={amount} required disabled={locked}
            className="min-h-11 rounded-xl border border-(--color-border-soft) bg-(--color-surface) px-3 text-right"
            onChange={event => updateAmount(event.target.value)} />
        </label>

        {review === null && <Button type="submit" className={primaryClass} disabled={locked}>راجع مبلغ الشحن</Button>}
      </form>

      {review !== null && (
        <div className="grid gap-3 rounded-xl bg-(--color-surface-warm-2) p-4">
          <p>مبلغ الشحن <strong><bdi dir="ltr">{formatAmount(review)}</bdi></strong></p>
          <div className="flex flex-wrap gap-2">
            <Button className={primaryClass} disabled={locked} onClick={confirmDeposit}>
              {deposit.isPending ? 'جارٍ تأكيد الشحن…' : 'أكّد الشحن'}
            </Button>
            <Button variant="outline" className={outlineClass} disabled={locked} onClick={() => setReview(null)}>إلغاء</Button>
          </div>
        </div>
      )}

      {notice && <p role="status">{notice}</p>}
      {error && <p role="alert" className="text-red-800">{error}</p>}
    </section>
  )
}
