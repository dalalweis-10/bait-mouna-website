import { FiHome, FiMapPin, FiPhone, FiUser } from 'react-icons/fi'

const inputClass = 'h-11 w-full rounded-xl border border-(--color-secondary)/55 bg-(--color-surface) text-sm focus:border-(--color-primary) focus:outline-none focus:ring-1 focus:ring-(--color-primary)/30'

const fields = [
  { name: 'recipientName', label: 'الاسم الكامل', placeholder: 'مثال: سارة أحمد', autoComplete: 'name', icon: FiUser },
  { name: 'recipientPhone', label: 'رقم الهاتف', placeholder: 'مثال: 0790000000', autoComplete: 'tel', type: 'tel', icon: FiPhone },
  { name: 'city', label: 'المدينة', placeholder: 'مثال: حلب', autoComplete: 'address-level2', maxLength: 120, icon: FiMapPin },
  { name: 'address', label: 'عنوان التوصيل', placeholder: 'الحي، الشارع، ورقم البناء', autoComplete: 'street-address', icon: FiHome },
]

export default function DeliveryFields({ values, showCity = false, children }) {
  return (
    <fieldset className="min-w-0 rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5">
      <legend className="sr-only">بيانات التوصيل</legend>
      <h2 aria-hidden="true" className="mb-4 font-heading text-xl md:text-2xl">بيانات التوصيل</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.filter(field => field.name !== 'city' || showCity).map(({ icon: Icon, label, name, ...props }) => (
          <label key={name} className="min-w-0 text-sm">
            <span className="mb-1.5 block">{label}</span>
            <span className="relative block">
              <Icon size={16} aria-hidden="true" className="pointer-events-none absolute start-3 top-3.5 text-(--color-icon-primary)" />
              {name === 'address' ? (
                <textarea {...props} name={name} rows={1} defaultValue={values?.[name] ?? ''} className={inputClass + ' block resize-none py-2.5 ps-10 pe-3'} />
              ) : (
                <input {...props} name={name} defaultValue={values?.[name] ?? ''} dir={props.type === 'tel' ? 'ltr' : undefined}
                  className={inputClass + (props.type === 'tel' ? ' ps-3 pe-10 text-right' : ' ps-10 pe-3')} />
              )}
            </span>
          </label>
        ))}
      </div>
      {children}
    </fieldset>
  )
}
