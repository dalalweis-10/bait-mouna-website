import { Link } from 'react-router-dom'
import { FiChevronLeft } from 'react-icons/fi'
import SectionHeading from '../sectionHeading/SectionHeading'
import GrandmotherItemCard from '../GrandmotherItemCard/GrandmotherItemCard'

export default function GrandmotherItemsSection({
  id,
  title,
  subtitle,
  linkLabel,
  linkTo,
  items = [],
  actionLabel,
  onAction,
}) {
  if (!items.length) return null

  return (
    <section className="container pb-(--section-spacing)" aria-labelledby={id}>
      <SectionHeading id={id} title={title} subtitle={subtitle} />

      {linkTo && linkLabel && (
        <div className="mt-(--space-4) flex justify-end border-b border-(--color-border-soft) pb-(--space-3)">
          <Link
            to={linkTo}
            className="flex items-center gap-(--space-1) text-[length:var(--font-caption)] text-(--color-accent) hover:underline"
          >
            {linkLabel}
            <FiChevronLeft size={16} aria-hidden="true" />
          </Link>
        </div>
      )}

      <ul className="mt-(--space-6) grid grid-cols-1 gap-(--space-6) sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <GrandmotherItemCard item={item} actionLabel={actionLabel} onAction={onAction} />
          </li>
        ))}
      </ul>
    </section>
  )
}