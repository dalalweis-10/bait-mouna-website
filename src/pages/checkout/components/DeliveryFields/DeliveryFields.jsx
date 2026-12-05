const inputClass =
  'min-h-11 w-full rounded-lg border border-(--color-border) bg-(--color-surface) px-3 py-2'

export default function DeliveryFields({ values }) {
  return (
    <fieldset className="min-w-0 rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5">
      <legend className="sr-only">بيانات التوصيل</legend>
      <h2 aria-hidden="true" className="mb-4 font-heading text-xl leading-snug md:text-2xl">بيانات التوصيل</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1">
          الاسم الكامل
          <input name="recipientName" defaultValue={values?.recipientName ?? ''} autoComplete="name" className={inputClass} />
        </label>
        <label className="grid gap-1">
          رقم الهاتف
          <input name="recipientPhone" defaultValue={values?.recipientPhone ?? ''} type="tel" autoComplete="tel" dir="ltr" className={inputClass} />
        </label>
        <label className="grid gap-1 sm:col-span-2">
          عنوان التوصيل
          <textarea name="address" defaultValue={values?.address ?? ''} autoComplete="street-address" rows={3} className={inputClass} />
        </label>
      </div>
    </fieldset>
  )
}