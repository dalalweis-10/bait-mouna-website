import { useId, useState } from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'

export default function PasswordField({
  label = 'كلمة المرور',
  name = 'password',
  value = '',
  onChange,
  error = '',
  placeholder = 'أدخل كلمة المرور',
  autoComplete = 'current-password',
  disabled = false,
}) {
  const id = useId()
  const errorId = `${id}-error`
  const [visible, setVisible] = useState(false)

  return (
    <div>
      <label htmlFor={id} className="mb-(--space-2) block text-[length:var(--font-caption)]">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="h-11 w-full rounded-(--radius-md) border border-(--color-input-border) bg-(--color-input-bg) ps-(--space-3) pe-(--space-10) text-[length:var(--font-caption)] placeholder:text-(--color-text-muted) focus-visible:outline-2 focus-visible:outline-(--color-secondary) disabled:opacity-70"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          className="absolute end-(--space-3) top-1/2 -translate-y-1/2 text-(--color-text-muted) hover:text-(--color-accent)"
        >
          {visible ? <FiEyeOff size={16} /> : <FiEye size={16} />}
        </button>
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-(--space-1) text-[length:var(--font-caption)] text-(--color-accent)">
          {error}
        </p>
      )}
    </div>
  )
}