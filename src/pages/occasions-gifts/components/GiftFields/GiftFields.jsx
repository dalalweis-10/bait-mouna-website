import { giftPackaging } from './gift-packaging'

export default function GiftFields({ enabled, onToggle, value, onChange, embedded = false, children }) {
  return (
    <fieldset className={embedded ? 'mt-4 grid min-w-0 gap-3 border-t border-(--color-border-soft) pt-3' : 'grid min-w-0 gap-4 rounded-lg border border-(--color-border-soft) bg-(--color-surface-warm-2)/60 p-4'}>
      <legend className="sr-only">تفاصيل الهدية</legend>

      <label className={embedded ? 'flex h-11 w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-xl border border-(--color-secondary)/55 bg-(--color-surface) px-3 text-sm font-semibold' : 'flex min-h-11 items-center gap-3 font-bold'}>
        <input type="checkbox" role={embedded ? 'switch' : undefined} checked={enabled}
          onChange={event => onToggle(event.target.checked)}
          className={embedded ? 'peer sr-only' : 'size-5 accent-(--color-primary)'} />
        إرسال الصندوق كهدية
        {embedded && (
          <span aria-hidden="true" className="relative h-6 w-11 shrink-0 rounded-full bg-(--color-border) after:absolute after:start-1 after:top-1 after:size-4 after:rounded-full after:bg-(--color-surface) after:transition-all peer-checked:bg-(--color-primary) peer-checked:after:start-6 peer-focus-visible:ring-2 peer-focus-visible:ring-(--color-primary)" />
        )}
      </label>

      {enabled && (
        <>
          {children}
          <div className="grid min-w-0 items-start gap-4 sm:grid-cols-2">
            <label className={embedded ? 'grid min-w-0 gap-1.5 text-sm' : 'grid min-w-0 gap-1'}>
              نوع التغليف
              <select value={value.packagingType}
                onChange={event => onChange({ ...value, packagingType: event.target.value })}
                className={embedded ? 'h-11 w-full min-w-0 rounded-xl border border-(--color-secondary)/55 bg-(--color-surface) px-3' : 'h-11 w-full rounded-xl border border-(--color-border-soft) bg-(--color-surface) px-3'}>
                {giftPackaging.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            <label className={embedded ? 'grid min-w-0 gap-1.5 text-sm' : 'grid min-w-0 gap-1'}>
              رسالة على البطاقة
              <textarea rows={2} maxLength={600} value={value.cardMessage}
                onChange={event => onChange({ ...value, cardMessage: event.target.value })}
                placeholder="اكتبوا رسالة قصيرة للمستلم"
                className="h-11 w-full min-w-0 resize-none rounded-xl border border-(--color-secondary)/55 bg-(--color-surface) px-3 py-2" />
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