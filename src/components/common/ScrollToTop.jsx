import { useEffect, useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > window.innerHeight)
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility)

    return () => {
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
    }
  }, [])

  if (!visible) return null

  function goToTop() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  return (
    <button
      type="button"
      aria-label="العودة لأعلى الصفحة"
      title="العودة لأعلى الصفحة"
      onClick={goToTop}
      className="fixed bottom-5 left-4 z-20 grid size-11 place-items-center rounded-full bg-(--color-primary) text-(--color-on-primary) shadow-(--shadow-card) hover:bg-(--color-primary-dark) focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary) sm:bottom-7 sm:left-7"
    >
      <FiArrowUp size={19} aria-hidden="true" />
    </button>
  )
}