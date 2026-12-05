import { Link } from 'react-router-dom'

export default function GrandmotherCta({ title, label, to }) {
  return (
    <section className="border-y border-(--color-border-soft) bg-(--color-surface-warm) py-(--space-10) md:py-(--space-12)">
      <div className="container text-center">
        <h2 className="text-[length:var(--font-h4)] leading-[1.4]">{title}</h2>
        <Link
          to={to}
          className="interactive-button mt-(--space-5) inline-flex h-11 items-center justify-center rounded-(--radius-md) bg-(--color-primary) px-(--space-8) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
        >
          {label}
        </Link>
      </div>
    </section>
  )
}