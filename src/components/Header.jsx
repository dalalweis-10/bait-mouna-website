import { useLogout, useSession } from '../hooks/useAuth'
import { NAV_LINKS } from './navigationLinks'
import { FiUser } from 'react-icons/fi'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiBox, FiMenu, FiX } from 'react-icons/fi'

// TODO: بعض هذه المسارات ليس لها Route في App.jsx بعد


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
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="relative z-30 border-b border-(--color-border-soft) bg-(--color-surface)">
      <div className="container flex h-[56px] items-stretch justify-between gap-4 md:h-[60px]">
        {/* يمين: الشعار */}
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="الصفحة الرئيسية"
          className="flex w-20 shrink-0 items-center justify-start sm:w-24"
        >
          <img src={import.meta.env.BASE_URL + 'namlia-header-logo.png'} alt="" className="h-10 w-full object-contain object-right md:h-11" />
        </Link>

        {/* الوسط: الروابط */}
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

        {/* يسار: الأيقونة + تسجيل الدخول + زر القائمة للموبايل */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to={ORDERS_PATH}
            aria-label="طلباتي"
            className="interactive-button flex h-9 w-9 items-center justify-center rounded-full text-(--color-icon-primary) hover:bg-(--color-surface-warm-2)"
          >
            <FiBox size={20} />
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

      {/* قائمة الموبايل والتابلت */}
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
    </header>
  )
}