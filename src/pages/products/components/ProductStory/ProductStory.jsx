import { FiBookOpen } from 'react-icons/fi'

export default function ProductStory({ story, title = 'حكايةهالصندوق' }) {
  if (!story?.text) return null

  return (
    <section className="container pt-(--section-spacing)" aria-labelledby="product-story-title">
      <div className="rounded-(--radius-xl) border border-(--color-border-soft) border-s-4 border-s-(--color-accent) bg-(--color-surface-warm) p-(--space-6) shadow-(--shadow-hover)">
        <div className="flex items-center gap-(--space-3)">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-(--radius-md) bg-(--color-secondary)/40 text-(--color-accent)">
            <FiBookOpen size={18} aria-hidden="true" />
          </span>
          <h2 id="product-story-title" className="text-[length:var(--font-h4)] leading-[1.4]">
            {title}
          </h2>
        </div>
        <p className="mt-(--space-4) text-[length:var(--font-label-2)] leading-[2] text-(--color-text-secondary)">
          {story.text}
        </p>
      </div>
    </section>
  )
}