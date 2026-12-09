import { FiCreditCard, FiTruck } from 'react-icons/fi'

const methods = [
  { value: 'CASH_ON_DELIVERY', title: 'الدفع عند الاستلام', description: 'ادفعوا نقدًا عند وصول الطلب.', icon: FiTruck },
  { value: 'WALLET', title: 'الدفع بالمحفظة', description: 'ادفعوا من رصيد محفظتكم.', icon: FiCreditCard },
]

export default function PaymentMethods({ value, onChange, disabled = false }) {
  return (
    <fieldset disabled={disabled} className="min-w-0 rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5">
      <legend className="sr-only">طريقة الدفع</legend>
      <h2 aria-hidden="true" className="mb-4 font-heading text-xl md:text-2xl">طريقة الدفع</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {methods.map(({ value: method, title, description, icon: Icon }) => (
          <label key={method} className="flex cursor-pointer items-start gap-2 rounded-xl border border-(--color-border) p-3 has-checked:border-(--color-primary) has-checked:bg-(--color-primary)/10 focus-within:ring-1 focus-within:ring-(--color-primary)">
            <input type="radio" name="paymentMethod" value={method} checked={value === method}
              onChange={() => onChange(method)} className="mt-1 shrink-0 accent-(--color-primary)" />
            <span>
              <span className="flex items-center gap-2 font-semibold">
                <Icon size={16} aria-hidden="true" className="shrink-0 text-(--color-primary)" />
                {title}
              </span>
              <span className="mt-1 block text-sm text-(--color-text-secondary)">{description}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
