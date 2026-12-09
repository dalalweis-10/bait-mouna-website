import { useState } from 'react'
import { LuCookingPot } from 'react-icons/lu'

export default function SubscriptionMealImage({ src, fallback, compact = false }) {
  const [failedSources, setFailedSources] = useState([])
  const image = [src, fallback].find(source => source && !failedSources.includes(source))

  return (
    <span className={'grid shrink-0 place-items-center overflow-hidden rounded-lg bg-(--color-surface-warm-2) text-(--color-primary) ' +
      (compact ? 'h-12 w-14' : 'h-16 w-20')}>
      {image ? (
        <img src={image} alt="" loading="lazy" className="h-full w-full object-cover"
          onError={() => setFailedSources(current => [...current, image])} />
      ) : <LuCookingPot size={20} aria-hidden="true" />}
    </span>
  )
}
