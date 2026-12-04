import { FiArrowRight } from 'react-icons/fi'
import { useLocation, useNavigate } from 'react-router-dom'

export default function BackButton() {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  if (pathname === '/') return null

  function goBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1)
      return
    }

    navigate('/', { replace: true })
  }

  return (
    <button
      type="button"
      aria-label="رجوع للصفحة السابقة"
      onClick={goBack}
      className="fixed bottom-5 left-4 z-20 grid size-11 place-items-center rounded-full bg-(--color-primary) text-(--color-on-primary) shadow-(--shadow-card) hover:bg-(--color-primary-dark) focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary) sm:bottom-7 sm:left-7"
    >
      <FiArrowRight size={19} aria-hidden="true" />
    </button>
  )
}