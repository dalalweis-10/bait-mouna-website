import { Link } from 'react-router-dom'

export default function ServiceCard({ title, description, image, media, actionLabel, to }) {
  return (
    <article className="interactive-card flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)]">
      {media ?? (
        <img
        src={image}
        alt=""
        loading="lazy"
        className="aspect-[16/10] w-full object-cover"
      />
      )}

      <div className="flex flex-1 flex-col items-start p-5 md:p-6">
        <h2 className="font-[var(--font-heading)] text-2xl md:text-3xl">{title}</h2>
        <p className="mb-5 mt-2 leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>

        <Link
          to={to}
          className="mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--color-primary)] px-6 py-2 text-center text-[var(--color-surface)] hover:bg-[var(--color-primary-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] sm:w-auto"
        >
          {actionLabel}
        </Link>
      </div>
    </article>
  )
}