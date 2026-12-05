import { useState } from 'react'
import PasswordField from '../PasswordField'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const savedEmailKey = 'mouneh.website.rememberedEmail'

function initialValues(initialEmail) {
  let saved = ''
  try {
    saved = localStorage.getItem(savedEmailKey) ?? ''
  } catch {
    // Email autofill is optional.
  }
  return { email: initialEmail || saved, password: '', remember: Boolean(saved) }
}

export default function LoginForm({ initialEmail, onSubmit, loading = false, serverError = '' }) {
  const [values, setValues] = useState(() => initialValues(initialEmail))
  const [errors, setErrors] = useState({})

  const setField = (field) => (value) => setValues((prev) => ({ ...prev, [field]: value }))

  const validate = () => {
    const next = {}
    if (!values.email.trim()) next.email = 'الرجاء إدخال البريد الإلكتروني'
    else if (!EMAIL_PATTERN.test(values.email.trim())) next.email = 'البريد الإلكتروني غير صحيح'
    if (!values.password) next.password = 'الرجاء إدخال كلمة المرور'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (loading) return
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) return

    const email = values.email.trim()
    try {
      if (values.remember) localStorage.setItem(savedEmailKey, email)
      else localStorage.removeItem(savedEmailKey)
    } catch {
      // Login still works if browser storage is blocked.
    }
    onSubmit({ email, password: values.password })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-(--space-4)">
      <div>
        <label htmlFor="login-email" className="mb-(--space-2) block text-[length:var(--font-caption)]">
          البريد الإلكتروني
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => setField('email')(e.target.value)}
          placeholder="name@example.com"
          disabled={loading}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'login-email-error' : undefined}
          className="h-11 w-full rounded-(--radius-md) border border-(--color-input-border) bg-(--color-input-bg) px-(--space-3) text-[length:var(--font-caption)] placeholder:text-(--color-text-muted) focus-visible:outline-2 focus-visible:outline-(--color-secondary) disabled:opacity-70"
        />
        {errors.email && (
          <p id="login-email-error" role="alert" className="mt-(--space-1) text-[length:var(--font-caption)] text-(--color-accent)">
            {errors.email}
          </p>
        )}
      </div>

      <PasswordField
        value={values.password}
        onChange={setField('password')}
        error={errors.password}
        disabled={loading}
      />

      <div className="flex items-center justify-between gap-(--space-3) text-[length:var(--font-caption)]">
        <label className="flex cursor-pointer items-center gap-(--space-2)">
          <input
            type="checkbox"
            checked={values.remember}
            onChange={(e) => setField('remember')(e.target.checked)}
            className="size-4 accent-(--color-primary)"
          />
          تذكّر بريدي الإلكتروني
        </label>
      </div>

      {serverError && (
        <p role="alert" className="text-[length:var(--font-caption)] text-(--color-accent)">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="interactive-button h-11 w-full rounded-(--radius-md) bg-(--color-primary) text-[length:var(--font-label-2)] text-(--color-on-primary) shadow-(--shadow-card) hover:bg-(--color-primary-dark) disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
      </button>
    </form>
  )
}