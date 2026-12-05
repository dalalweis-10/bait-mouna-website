export default function PaymentMethods({ value, onChange }) {
  return (
    <fieldset className="min-w-0 rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5">
      <legend className="sr-only">طريقة الدفع</legend>
      <h2 aria-hidden="true" className="mb-4 font-heading text-xl leading-snug md:text-2xl">طريقة الدفع</h2>
      <div className="grid gap-3">
        <label className="flex min-h-11 items-center gap-3">
          <input type="radio" name="paymentMethod" value="CASH_ON_DELIVERY" checked={value === "CASH_ON_DELIVERY"} onChange={(event) => onChange(event.target.value)} className="accent-(--color-primary)" />
          الدفع عند الاستلام
        </label>
        <label className="flex min-h-11 items-center gap-3">
          <input type="radio" name="paymentMethod" value="WALLET" checked={value === "WALLET"} onChange={(event) => onChange(event.target.value)} className="accent-(--color-primary)" />
          الدفع بالمحفظة
        </label>
      </div>
    </fieldset>
  )
}