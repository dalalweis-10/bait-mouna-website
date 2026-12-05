import { useState } from 'react'
import Button from '../../../../components/common/Button'
import PasswordField from '../../PasswordField'

const fields = [
  { name: 'fullName', label: 'الاسم الكامل', type: 'text', autoComplete: 'name', required: true, minLength: 2, maxLength: 120 },
  { name: 'email', label: 'البريد الإلكتروني', type: 'email', autoComplete: 'email', required: true, maxLength: 254, dir: 'ltr' },
  { name: 'phone', label: 'رقم الهاتف (اختياري)', type: 'tel', autoComplete: 'tel', maxLength: 24, dir: 'ltr' },
]

export default function RegisterForm({ onSubmit, loading = false, serverError = '' }) {
  const [password, setPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const fullName = form.get('fullName').trim()
    const email = form.get('email').trim()
    const phone = form.get('phone').trim()
    setNotice('')
    setPasswordError('')

    if (fullName.length < 2) return setNotice('أدخل اسمًا كاملًا من حرفين على الأقل.')
    if (phone && !/^[+]?\d[\d ()-]{5,21}\d$/.test(phone)) return setNotice('تحقّق من صيغة رقم الهاتف.')
    if (password.length < 8 || password.length > 72) return setPasswordError('أدخل كلمة مرور بين ٨ و٧٢ حرفًا.')

    if (!onSubmit) return setNotice('إنشاء الحساب غير مفعّل بعد.')
    onSubmit({ fullName, email, password, role: 'CUSTOMER', ...(phone ? { phone } : {}) })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {fields.map(({ name, label, ...props }) => (
        <label key={name} className="grid gap-2 text-sm">
          {label}
          <input name={name} disabled={loading} {...props}
            className="w-full rounded-(--radius-md) border border-(--color-input-border) bg-(--color-input-bg) px-3 focus-visible:outline-2 focus-visible:outline-(--color-primary)" />
        </label>
      ))}

      <PasswordField name="password" autoComplete="new-password" placeholder="٨ أحرف على الأقل"
        value={password} onChange={setPassword} error={passwordError} disabled={loading} />

      {(notice || serverError) && <p role="alert" className="text-sm text-(--color-accent)">{notice || serverError}</p>}

      <Button type="submit" disabled={loading} className="w-full rounded-(--radius-md) bg-(--color-primary) text-white transition-colors hover:bg-(--color-primary-dark) disabled:opacity-70">
        {loading ? 'جارٍ إنشاء الحساب…' : 'أنشئ حسابًا'}
      </Button>
    </form>
  )
}
