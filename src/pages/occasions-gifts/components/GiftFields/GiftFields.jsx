export const giftPackaging = [
  { value: 'STANDARD', label: 'تغليف عادي' },
  { value: 'GIFT_BOX', label: 'صندوق هدية' },
  { value: 'EMBROIDERED', label: 'تغليف مطرّز' },
]

export default function GiftFields({ enabled, onToggle, value, onChange }) {
  return (
    <fieldset className="grid min-w-0 gap-4 rounded-lg border border-(--color-border-soft) bg-(--color-surface-warm-2)/60 p-4">
      <legend className="sr-only">تفاصيل الهدية</legend>

      <label className="flex min-h-11 items-center gap-3 font-bold">
        <input
          type="checkbox"
          checked={enabled}
          onChange={event => onToggle(event.target.checked)}
          className="size-5 accent-(--color-primary)"
        />
        إرسال الصندوق كهدية
      </label>

      {enabled && (
        <>
          <div className="grid items-start gap-3 sm:grid-cols-2">
            <label className="grid gap-1">
              نوع التغليف
              <select
                value={value.packagingType}
                onChange={event => onChange({ ...value, packagingType: event.target.value })}
                className="h-14 w-full rounded-lg border border-(--color-border-soft) bg-(--color-surface) px-3"
              >
                {giftPackaging.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>

            <label className="grid gap-1">
              بطاقة الإهداء
              <textarea
                rows={2}
                maxLength={600}
                value={value.cardMessage}
                onChange={event => onChange({ ...value, cardMessage: event.target.value })}
                placeholder="اكتبوا رسالة قصيرة للمستلم"
                className="h-14 min-h-14 w-full resize-y rounded-lg border border-(--color-border-soft) bg-(--color-surface) px-3 py-2"
              />
            </label>
          </div>

          <p className="text-sm text-(--color-text-secondary)">
            التغليف وبطاقة الإهداء مشمولين بسعر الصندوق.
          </p>
        </>
      )}
    </fieldset>
  )
}