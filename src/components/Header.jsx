import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiBox, FiMenu, FiX } from 'react-icons/fi'

// TODO: بعض هذه المسارات ليس لها Route في App.jsx بعد
const NAV_LINKS = [
  { id: 'grandmothers', label: 'الجدات', to: '/grandmothers' },
  { id: 'boxes', label: 'البوكسات', to: '/products' },
  { id: 'subscriptions', label: 'الاشتراكات', to: '/subscriptions' },
  { id: 'occasions', label: 'المناسبات والهدايا', to: '/occasions' },
  { id: 'international', label: 'طلبات الشحن الدولي', to: '/international-orders' },
]

const LOGIN_PATH = '/login'
const ORDERS_PATH = '/cart'

const linkClass = ({ isActive }) =>
  `text-[length:var(--font-label-2)] transition-colors hover:text-(--color-accent) ${
    isActive ? 'font-bold text-(--color-accent)' : 'text-(--color-on-secondary)'
  }`

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="relative z-30 bg-(--color-secondary)">
      <div className="container flex h-[56px] items-stretch justify-between gap-4 md:h-[60px]">
        {/* يمين: الشعار */}
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="الصفحة الرئيسية"
          className="flex w-[64px] shrink-0 items-center justify-center bg-(--color-primary) font-heading text-[length:var(--font-label-2)] text-(--color-on-primary)"
        >
          LOGO
        </Link>

        {/* الوسط: الروابط */}
        <nav
          className="hidden flex-1 items-center justify-center gap-6 lg:flex xl:gap-10"
          aria-label="التنقل الرئيسي"
        >
          {NAV_LINKS.map((item) => (
            <NavLink key={item.id} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* يسار: الأيقونة + تسجيل الدخول + زر القائمة للموبايل */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to={ORDERS_PATH}
            aria-label="طلباتي"
            className="interactive-button flex h-9 w-9 items-center justify-center rounded-full text-(--color-icon-primary) hover:bg-white/40"
          >
            <FiBox size={20} />
          </Link>

          <Link
            to={LOGIN_PATH}
            className="interactive-button whitespace-nowrap rounded-full bg-(--color-primary) px-5 py-2 text-[length:var(--font-caption)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
          >
            تسجيل الدخول
          </Link>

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
          className="absolute inset-x-0 top-full bg-(--color-secondary) shadow-(--shadow-card) lg:hidden"
          aria-label="قائمة الموبايل"
        >
          <div className="container flex flex-col pb-4">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.id}
                to={item.to}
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