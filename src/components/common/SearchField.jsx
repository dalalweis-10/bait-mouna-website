import { FiSearch } from 'react-icons/fi'

export default function SearchField({
  value = '',
  onChange,
  placeholder = 'ابحث...',
  label = 'بحث',
  id = 'search-field',
  className = '',
}) {
  return (
    <form
      role="search"
      onSubmit={(e) => e.preventDefault()}
      className={`relative ${className}`}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-(--radius-md) border border-(--color-border-soft) bg-(--color-surface) ps-(--space-3) pe-(--space-10) text-[length:var(--font-caption)] text-(--color-text-primary) placeholder:text-(--color-text-muted) focus-visible:outline-2 focus-visible:outline-(--color-secondary)"
      />
      <FiSearch
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute end-(--space-3) top-1/2 -translate-y-1/2 text-(--color-text-muted)"
      />
    </form>
  )
}