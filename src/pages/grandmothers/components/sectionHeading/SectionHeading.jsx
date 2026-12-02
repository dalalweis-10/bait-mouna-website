export default function SectionHeading({ id, title, subtitle }) {
  return (
    <div className="text-center">
      <h2 id={id} className="text-[length:var(--font-h4)] leading-[1.4]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-(--space-1) text-[length:var(--font-caption)] text-(--color-text-muted)">
          {subtitle}
        </p>
      )}
    </div>
  )
}