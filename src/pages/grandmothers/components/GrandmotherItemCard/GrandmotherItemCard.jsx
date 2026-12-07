export default function GrandmotherItemCard({
  item,
  actionLabel,
  onAction,
  disabled = false,
  showDivider = false,
}) {
  if (!item) return null

  const { name, description, price, image } = item
  const dividerClass = showDivider
    ? 'border-t border-(--color-border-soft) pt-3'
    : ''

  return (
    <article className="interactive-card flex h-full flex-col overflow-hidden rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface-warm)">
      {image ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      ) : (
        <div
          className="aspect-[4/3] w-full bg-(--color-secondary)/40"
          aria-hidden="true"
        />
      )}

      <div className="flex flex-1 flex-col gap-(--space-2) p-(--space-3)">
        <h3 className="text-[length:var(--font-label-1)] leading-[1.4]">
          {name}
        </h3>

        <p className="flex-1 text-[length:var(--font-caption)] leading-[1.9] text-(--color-text-muted)">
          {description}
        </p>

        <div
          className={`mt-(--space-2) flex flex-wrap items-center justify-between gap-(--space-3) ${dividerClass}`}
        >
          <bdi
            dir="ltr"
            className="text-[length:var(--font-label-1)] font-bold text-(--color-accent)"
          >
            {price} {item.currency ?? 'SYP'}
          </bdi>

          <button
            type="button"
            disabled={disabled}
            onClick={() => onAction?.(item)}
            className="interactive-button rounded-(--radius-md) bg-(--color-primary) px-(--space-4) py-(--space-2) text-[length:var(--font-caption)] text-(--color-on-primary) enabled:hover:bg-(--color-primary-dark) disabled:cursor-not-allowed disabled:opacity-55"
          >
            {actionLabel}
          </button>
        </div>
      </div>
    </article>
  )
}