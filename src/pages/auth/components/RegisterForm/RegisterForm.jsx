import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiX } from 'react-icons/fi'
import PasswordField from '../../PasswordField'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 6

const inputClass =
  'h-11 w-full rounded-(--radius-md) border border-(--color-input-border) bg-(--color-input-bg) px-(--space-3) text-[length:var(--font-caption)] placeholder:text-(--color-text-muted) focus-visible:outline-2 focus-visible:outline-(--color-secondary) disabled:opacity-70'

function TextField({ id, label, error, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="mb-(--space-2) block text-[length:var(--font-caption)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-(--space-1) text-[length:var(--font-caption)] text-(--color-accent)">
          {error}
        </p>
      )}
    </div>
  )
}

// onSubmit({ firstName, lastName, email, password }): مرّره من RegisterPage عند ربط الـ API
export default function RegisterForm({ onSubmit, loading = false, serverError = '' }) {
  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')

  const setField = (field) => (value) => setValues((prev) => ({ ...prev, [field]: value }))

  const validate = () => {
    const next = {}
    if (!values.firstName.trim()) next.firstName = 'الرجاء إدخال الاسم الأول'
    if (!values.lastName.trim()) next.lastName = 'الرجاء إدخال اسم العائلة'
    if (!values.email.trim()) next.email = 'الرجاء إدخال البريد الإلكتروني'
    else if (!EMAIL_PATTERN.test(values.email.trim())) next.email = 'البريد الإلكتروني غير صحيح'
    if (values.password.length < MIN_PASSWORD_LENGTH) next.password = `كلمة المرور ${MIN_PASSWORD_LENGTH} أحرف على الأقل`
    if (!values.confirmPassword) next.confirmPassword = 'الرجاء تأكيد كلمة المرور'
    else if (values.confirmPassword !== values.password) next.confirmPassword = 'كلمتا المرور غير متطابقتين'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    setNotice('')
    if (Object.keys(next).length) return

    if (!onSubmit) {
      setNotice('إنشاء الحساب غير مفعّل بعد، بانتظار ربط الـ API.')
      return
    }
    onSubmit({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
      password: values.password,
    })
  }

  return (
    <>
      {/* يحتاج أن تكون بطاقة AuthLayout عليها كلاس relative */}
      <Link
        to="/"
        aria-label="إغلاق"
        className="interactive-button absolute end-(--space-4) top-(--space-4) flex size-8 items-center justify-center rounded-full bg-(--color-secondary)/40 text-(--color-text-primary) hover:bg-(--color-secondary)"
      >
        <FiX size={16} />
      </Link>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-(--space-4)">
        <div className="grid grid-cols-2 gap-(--space-3)">
          <TextField
            id="register-first-name"
            name="firstName"
            label="الاسم الأول"
            placeholder="مثال: سارة"
            autoComplete="given-name"
            value={values.firstName}
            onChange={(e) => setField('firstName')(e.target.value)}
            error={errors.firstName}
            disabled={loading}
          />
          <TextField
            id="register-last-name"
            name="lastName"
            label="اسم العائلة"
            placeholder="مثال: الشامي"
            autoComplete="family-name"
            value={values.lastName}
            onChange={(e) => setField('lastName')(e.target.value)}
            error={errors.lastName}
            disabled={loading}
          />
        </div>

        <TextField
          id="register-email"
          name="email"
          type="email"
          label="البريد الإلكتروني"
          placeholder="name@example.com"
          autoComplete="email"
          value={values.email}
          onChange={(e) => setField('email')(e.target.value)}
          error={errors.email}
          disabled={loading}
        />

        <PasswordField
          label="كلمة المرور"
          name="password"
          placeholder="6 أحرف على الأقل"
          autoComplete="new-password"
          value={values.password}
          onChange={setField('password')}
          error={errors.password}
          disabled={loading}
        />

        <PasswordField
          label="تأكيد كلمة المرور"
          name="confirmPassword"
          placeholder="أعد كتابة كلمة المرور"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={setField('confirmPassword')}
          error={errors.confirmPassword}
          disabled={loading}
        />

        {(serverError || notice) && (
          <p role="alert" className="text-[length:var(--font-caption)] text-(--color-accent)">
            {serverError || notice}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="interactive-button h-11 w-full rounded-(--radius-md) bg-(--color-primary) text-[length:var(--font-label-2)] text-(--color-on-primary) shadow-(--shadow-card) hover:bg-(--color-primary-dark) disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'جارٍ إنشاء الحساب...' : 'إنشاء حساب'}
        </button>
      </form>
    </>
  )
}