import useCart, { dismissCartAddition, useCartAddition } from '../hooks/useCart'
import { useLogout, useSession } from '../hooks/useAuth'
import { NAV_LINKS } from './navigationLinks'
import { FiUser } from 'react-icons/fi'
import { LuDoorOpen } from 'react-icons/lu'
import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiBox, FiCalendar, FiGift, FiGlobe, FiHome, FiUsers } from 'react-icons/fi'



const mobileLinks = {
  home: { icon: FiHome, label: 'الرئيسية' },
  grandmothers: { icon: FiUsers, label: 'الجدات' },
  boxes: { icon: FiBox, label: 'الصناديق' },
  subscriptions: { icon: FiCalendar, label: 'الاشتراكات' },
  occasions: { icon: FiGift, label: 'المناسبات' },
  international: { icon: FiGlobe, label: 'الشحن' },
}

const LOGIN_PATH = '/login'
const ORDERS_PATH = '/cart'

const linkClass = ({ isActive }) =>
  `text-[length:var(--font-label-2)] transition-colors hover:text-(--color-accent) ${
    isActive ? 'font-bold text-(--color-accent)' : 'text-(--color-on-secondary)'
  }`

export default function Header() {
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

  return (
    <header className="relative z-30 border-b border-(--color-border-soft) bg-(--color-surface)">
      <div className="container flex h-[56px] items-stretch justify-between gap-2 md:h-[60px] lg:gap-4">
        <Link
          to="/"
          aria-label="الصفحة الرئيسية"
          className="flex w-20 shrink-0 items-center justify-start sm:w-24"
        >
          <img src={import.meta.env.BASE_URL + 'namliya-wordmark.png'} alt="" className="h-10 w-full object-contain object-right md:h-11" />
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

        <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-3">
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
              title="حسابي"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full lg:w-auto lg:px-3 text-(--color-icon-primary) hover:bg-(--color-surface-warm-2)"
            >
              <FiUser aria-hidden="true" size={19} />
              <span className="sr-only">حسابي</span>
            </Link>
          )}
          {session ? (
            <button type="button" onClick={() => logout.mutate()} disabled={logout.isPending}
              aria-label="تسجيل الخروج" title="تسجيل الخروج"
              className="interactive-button inline-flex h-9 w-9 items-center justify-center rounded-full text-(--color-icon-primary) hover:bg-(--color-surface-warm-2) disabled:opacity-70">
              <LuDoorOpen size={20} aria-hidden="true" />
            </button>
          ) : (
            <Link
              to={LOGIN_PATH}
              className="interactive-button whitespace-nowrap rounded-full bg-(--color-primary) px-5 py-2 text-[length:var(--font-caption)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
            >
              تسجيل الدخول
            </Link>
          )}

        </div>
      </div>

      <nav aria-label="التنقل على الموبايل" className="fixed inset-x-0 bottom-0 z-30 border-t border-(--color-border-soft) bg-(--color-surface) pb-[env(safe-area-inset-bottom)] shadow-(--shadow-card) lg:hidden">
        <div className="mx-auto grid h-16 max-w-2xl grid-cols-6 items-stretch px-1">
          {NAV_LINKS.map((item) => {
            const { icon: Icon, label } = mobileLinks[item.id]
            return (
              <NavLink key={item.id} to={item.to} end={item.to === '/'} aria-label={item.label}
                className={({ isActive }) => 'flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg text-[11px] leading-tight ' +
                  (isActive ? 'bg-(--color-surface-warm-2) font-bold text-(--color-primary-dark)' : 'text-(--color-on-secondary)')}>
                <Icon size={20} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>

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