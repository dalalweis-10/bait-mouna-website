import useCart, { dismissCartAddition, useCartAddition } from '../hooks/useCart'
import { useLogout, useSession } from '../hooks/useAuth'
import { NAV_LINKS } from './navigationLinks'
import { FiUser } from 'react-icons/fi'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiBox, FiMenu, FiX } from 'react-icons/fi'



const LOGIN_PATH = '/login'
const ORDERS_PATH = '/cart'

const linkClass = ({ isActive }) =>
  `text-[length:var(--font-label-2)] transition-colors hover:text-(--color-accent) ${
    isActive ? 'font-bold text-(--color-accent)' : 'text-(--color-on-secondary)'
  }`

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const session = useSession()
  const logout = useLogout()
  const items = useCart()
  const addition = useCartAddition()
  const { key: routeKey } = useLocation()
  const previous = useRef({ routeKey, addition })

  useEffect(() => {
    const changedRoute = previous.current.routeKey !== routeKey
    const sameAddition = previous.current.addition === addition
    previous.current = { routeKey, addition }
    if (changedRoute && sameAddition && addition) dismissCartAddition(2000)
  }, [routeKey, addition])
  const cartCount = items.reduce((total, item) => {
    const quantity = Number(item?.quantity ?? 1)
    return Number.isFinite(quantity) && quantity > 0 ? total + quantity : total
  }, 0)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="relative z-30 border-b border-(--color-border-soft) bg-(--color-surface)">
      <div className="container flex h-[56px] items-stretch justify-between gap-4 md:h-[60px]">
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="الصفحة الرئيسية"
          className="flex w-20 shrink-0 items-center justify-start sm:w-24"
        >
          <img src={import.meta.env.BASE_URL + 'namlia-header-logo.png'} alt="" className="h-10 w-full object-contain object-right md:h-11" />
        </Link>

        <nav
          className="hidden flex-1 items-center justify-center gap-4 lg:flex xl:gap-8"
          aria-label="التنقل الرئيسي"
        >
          {NAV_LINKS.map((item) => (
            <NavLink key={item.id} to={item.to} end={item.to === '/'} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            to={ORDERS_PATH}
            aria-label={cartCount ? 'السلة، عدد الصناديق ' + cartCount : 'السلة'}
            className="interactive-button relative flex h-9 w-9 items-center justify-center rounded-full text-(--color-icon-primary) hover:bg-(--color-surface-warm-2)"
          >
            <FiBox size={20} />
            {cartCount > 0 && (
              <span aria-hidden="true" className="absolute -end-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-(--color-primary) px-1 text-xs tabular-nums text-(--color-on-primary)">
                {cartCount}
              </span>
            )}
          </Link>

          {session && (
            <Link
              to="/profile"
              onClick={closeMenu}
              title="حسابي"
              className="inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-(--color-icon-primary) hover:bg-(--color-surface-warm-2)"
            >
              <FiUser aria-hidden="true" size={19} />
              <span className="sr-only">حسابي</span>
            </Link>
          )}
          {session ? (
            <button type="button" onClick={() => logout.mutate()} disabled={logout.isPending}
              className="whitespace-nowrap rounded-full border border-(--color-primary) px-3 py-2 text-sm text-(--color-primary) hover:bg-(--color-surface-warm-2) disabled:opacity-70">
              تسجيل الخروج
            </button>
          ) : (
            <Link
              to={LOGIN_PATH}
              className="interactive-button whitespace-nowrap rounded-full bg-(--color-primary) px-5 py-2 text-[length:var(--font-caption)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
            >
              تسجيل الدخول
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="flex h-10 w-10 items-center justify-center rounded-md text-(--color-on-secondary) lg:hidden"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="absolute inset-x-0 top-full bg-(--color-surface) shadow-(--shadow-card) lg:hidden"
          aria-label="قائمة الموبايل"
        >
          <div className="container flex flex-col pb-4">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.id}
                to={item.to} end={item.to === '/'}
                onClick={closeMenu}
                className={(state) => `py-3 ${linkClass(state)}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}

      <div className="fixed end-(--page-padding) top-[calc(56px+var(--space-2))] z-40 w-[min(20rem,calc(100%-2*var(--page-padding)))] md:top-[calc(60px+var(--space-2))]" dir="rtl">
        <p role="status" className="sr-only">
          {addition && <>انضاف لسلتك: {addition.name}</>}
        </p>
        {addition && (
          <div className={"flex items-center gap-3 rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-3 shadow-(--shadow-hover)  motion-safe:transition-opacity motion-safe:duration-[220ms] " + (addition.closing ? "pointer-events-none opacity-0" : "opacity-100")}>
            <span aria-hidden="true" className="grid size-12 shrink-0 -rotate-6 place-items-center rounded-full border border-dashed border-(--color-primary) bg-(--color-background)">
              <span className="relative block h-8 w-[22px] overflow-hidden">
                <img src={import.meta.env.BASE_URL + 'namlia-header-logo.png'} alt=""
                  className="absolute right-0 top-0 h-8 w-auto max-w-none" />
              </span>
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-(--color-primary-dark)">انضاف لسلتك</p>
              <p className="break-words text-sm text-(--color-text-primary)">{addition.name}</p>
            </div>
            <Link to={ORDERS_PATH}
              className="shrink-0 rounded-(--radius-sm) px-1 py-2 text-sm font-bold text-(--color-accent) underline underline-offset-2">
              عرض السلة
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}