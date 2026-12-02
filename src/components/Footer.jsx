import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMail, FiPhone } from 'react-icons/fi'
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa'

const QUICK_LINKS = [
  { id: 'home', label: 'الرئيسية', to: '/' },
  { id: 'subscriptions', label: 'الاشتراكات', to: '/subscriptions' },
  { id: 'boxes', label: 'البوكسات', to: '/products' },
  { id: 'grandmothers', label: 'الجدات', to: '/grandmothers' },
  { id: 'occasions', label: 'المناسبات والهدايا', to: '/occasions' },
  { id: 'international', label: 'الشحن الدولي', to: '/international-orders' },
]

const SERVICE_LINKS = [
  { id: 'contact', label: 'تواصل معنا', to: '/contact' },
  { id: 'faq', label: 'الأسئلة الشائعة', to: '/faq' },
  { id: 'privacy', label: 'سياسة الخصوصية', to: '/privacy' },
  { id: 'terms', label: 'شروط الاستخدام', to: '/terms' },
]

// TODO (أنت): ضع روابط حسابات التواصل الحقيقية في href
const SOCIALS = [
  { id: 'instagram', label: 'إنستغرام', icon: FaInstagram, href: '' },
  { id: 'facebook', label: 'فيسبوك', icon: FaFacebookF, href: '' },
  { id: 'whatsapp', label: 'واتساب', icon: FaWhatsapp, href: '' },
  { id: 'youtube', label: 'يوتيوب', icon: FaYoutube, href: '' },
]

const PHONE = '+963 11 234 5678'
const EMAIL = 'hello@namlia.com'

const columnClass = 'lg:border-e lg:border-(--color-divider-warm) lg:pe-(--space-6)'
const headingClass = 'mb-(--space-4) text-[length:var(--font-label-1)]'
const linkClass =
  'text-[length:var(--font-label-2)] text-(--color-text-primary) hover:text-(--color-accent)'

function Divider() {
  return (
    <div className="relative h-px bg-(--color-divider-warm)" aria-hidden="true">
      <span className="absolute start-1/2 top-1/2 size-2 -translate-y-1/2 rotate-45 bg-(--color-secondary)" />
    </div>
  )
}

// onSubscribe(email): مرّره من الأب عند ربط الـ API
export default function Footer({ onSubscribe }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) {
      setStatus('الرجاء إدخال البريد الإلكتروني')
      return
    }
    if (!onSubscribe) {
      setStatus('خدمة الاشتراك غير مفعّلة بعد')
      return
    }
    onSubscribe(email.trim())
    setEmail('')
    setStatus('')
  }

  return (
    <footer className="footer-surface mt-(--section-spacing)">
      <Divider />
      <div className="container grid grid-cols-1 gap-(--space-8) py-(--space-10) sm:grid-cols-2 lg:grid-cols-4 lg:gap-(--space-6)">
        {/* العلامة */}
        <div className={columnClass}>
          <Link to="/" className="font-heading text-[length:var(--font-h4)] text-(--color-text-primary)">
            نملية
          </Link>
          <p className="mt-(--space-1) text-[length:var(--font-caption)] text-(--color-accent)">
            مأكولات ومونة بيتية بأيادي الجدات
          </p>
          <p className="mt-(--space-4) text-[length:var(--font-caption)] leading-[1.9]">
            نحيي نكهات البيوت الشامية القديمة ومونة المواسم المحضّرة على الأصول، من مطبخ جداتنا إلى مائدتكم بكل عناية وصدق.
          </p>
          <blockquote className="mt-(--space-4) rounded-(--radius-md) border-s-2 border-(--color-accent) bg-(--color-surface-warm) p-(--space-3) text-[length:var(--font-caption)] leading-[1.9]">
            «كل مرطبان يحمل حكاية، وكل طبخة تحضّر بصبر وحبّ كما في بيت الجدّة.»
            <span className="mt-(--space-1) block text-(--color-text-secondary)">— وصفات ملوّنة حيلًا بعد حيل</span>
          </blockquote>
        </div>

        {/* روابط سريعة */}
        <nav aria-label="روابط سريعة" className={columnClass}>
          <h3 className={headingClass}>روابط سريعة</h3>
          <ul className="flex flex-col gap-(--space-3)">
            {QUICK_LINKS.map((l) => (
              <li key={l.id}>
                <Link to={l.to} className={linkClass}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* خدمة العملاء */}
        <nav aria-label="خدمة العملاء" className={columnClass}>
          <h3 className={headingClass}>خدمة العملاء</h3>
          <ul className="flex flex-col gap-(--space-3)">
            {SERVICE_LINKS.map((l) => (
              <li key={l.id}>
                <Link to={l.to} className={linkClass}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* تواصل معنا */}
        <div>
          <h3 className={headingClass}>تواصل معنا</h3>
          <ul className="flex flex-col gap-(--space-3) text-[length:var(--font-label-2)]">
            <li>
              <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="flex items-center gap-(--space-2) hover:text-(--color-accent)">
                <FiPhone size={16} />
                <span dir="ltr">{PHONE}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-(--space-2) hover:text-(--color-accent)">
                <FiMail size={16} />
                <span dir="ltr">{EMAIL}</span>
              </a>
            </li>
          </ul>

          <ul className="mt-(--space-4) flex gap-(--space-3)">
            {SOCIALS.map(({ id, label, icon: Icon, href }) => (
              <li key={id}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="interactive-button flex size-9 items-center justify-center rounded-full border border-(--color-border) bg-(--color-surface) hover:text-(--color-accent)"
                  >
                    <Icon size={15} />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-label={`${label} (الرابط غير مضاف بعد)`}
                    className="flex size-9 cursor-not-allowed items-center justify-center rounded-full border border-(--color-border) bg-(--color-surface) opacity-70"
                  >
                    <Icon size={15} />
                  </button>
                )}
              </li>
            ))}
          </ul>

          <form onSubmit={handleSubmit} className="mt-(--space-6)" noValidate>
            <label htmlFor="footer-email" className="mb-(--space-2) block text-[length:var(--font-caption)]">
              اشترك في رسائل مطبخ الجدّة ومواسم المونة
            </label>
            <div className="flex gap-(--space-2)">
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="بريدك الإلكتروني"
                className="min-w-0 flex-1 rounded-(--radius-md) border border-(--color-input-border) bg-(--color-input-bg) px-(--space-3) py-(--space-2) text-[length:var(--font-caption)] focus-visible:outline-2 focus-visible:outline-(--color-secondary)"
              />
              <button
                type="submit"
                className="interactive-button rounded-(--radius-md) bg-(--color-primary) px-(--space-4) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
              >
                اشتراك
              </button>
            </div>
            {status && (
              <p role="status" className="mt-(--space-2) text-[length:var(--font-caption)]">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
      <Divider />
    </footer>
  )
}