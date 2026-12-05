import { useState } from 'react'
import { FiGift } from 'react-icons/fi'
import openBoxImage from '../../../../assets/GiftBox.png'

const imageClass = 'absolute inset-0 size-full object-cover'

export default function GiftBoxPreview({ closedImage }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <button
      type="button"
      aria-label={isOpen ? 'سكّروا معاينة صندوق الهدية' : 'افتحوا معاينة صندوق الهدية'}
      aria-expanded={isOpen}
      onClick={() => setIsOpen(open => !open)}
      className="relative isolate block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-(--color-background-alt) focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--color-primary)"
    >
      <img
        src={openBoxImage}
        alt=""
        className={`${imageClass} motion-safe:transition-opacity motion-safe:duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />

      <img
        src={closedImage}
        alt=""
        className={`${imageClass} [clip-path:inset(44%_0_0)] motion-safe:transition-opacity motion-safe:duration-500 ${isOpen ? 'opacity-0' : 'opacity-100'}`}
      />

      <img
        src={closedImage}
        alt=""
        className={`${imageClass} [clip-path:inset(0_0_56%)] motion-safe:transition-[translate,opacity] motion-safe:duration-500 ${isOpen ? 'opacity-0 motion-safe:-translate-y-1/2' : 'opacity-100'}`}
      />

      <span className="absolute start-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-(--color-surface) px-4 py-2 text-sm text-(--color-primary)">
        <FiGift aria-hidden="true" />
        {isOpen ? 'هدية مليانة محبة' : 'افتحوا الصندوق'}
      </span>
    </button>
  )
}