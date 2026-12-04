import { NAV_LINKS } from './navigationLinks'
import { Link } from 'react-router-dom'
import { FiChevronDown, FiMail, FiPhone } from 'react-icons/fi'
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'

const quickLinks = [{ label: 'الرئيسية', to: '/' }, ...NAV_LINKS]

const socialLinks = [
  { label: 'إنستغرام', Icon: FaInstagram, href: 'https://www.instagram.com/namlyyh/' },
  { label: 'فيسبوك', Icon: FaFacebookF },
  { label: 'واتساب', Icon: FaWhatsapp },
]

const heading = 'mb-3 text-xl font-bold text-(--color-primary-dark)'
const link = 'transition-colors hover:text-(--color-accent) hover:underline underline-offset-4'
const icon = 'grid size-10 place-items-center rounded-full border border-(--color-divider-warm) bg-(--color-surface) text-(--color-primary-dark)'

export default function Footer() {
  return (
    <footer dir="rtl" className="mt-(--section-spacing) border-t border-(--color-divider-warm) bg-(--color-surface-warm-2)">
      <div className="container grid gap-x-8 gap-y-7 py-8 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_0.95fr_1.15fr] lg:py-10">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <img src={import.meta.env.BASE_URL + 'namlia-footer-logo.png'} alt="" width="44" height="66" />
            <span className="font-heading text-3xl text-(--color-primary-dark)">نملية</span>
          </Link>
          <p className="mt-2 text-sm leading-relaxed">مونة وأكلات بيتية من إيدين الجدات.</p>
        </div>

        <nav aria-label="روابط سريعة">
          <h2 className={heading}>روابط سريعة</h2>
          <ul className="grid gap-2 text-sm">
            {quickLinks.map(({ label, to }) => (
              <li key={to}><Link className={link} to={to}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>خدمة العملاء</h2>
          <div className="grid justify-items-start gap-2 text-sm">
            <details className="group">
              <summary className={link + ' flex cursor-pointer list-none items-center gap-2'}>
                الأسئلة الشائعة
                <FiChevronDown aria-hidden="true" className="group-open:rotate-180" />
              </summary>
              <p className="mt-2 font-semibold">كيف أختار خطة اشتراك؟</p>
              <p>من صفحة الاشتراكات، اختر خطة أسبوعية أو شهرية، ثم حدّد طبخاتك لكل يوم.</p>
            </details>
            <a href="#footer-contact" className={link}>تواصل معنا</a>
          </div>
        </div>

        <div id="footer-contact" tabIndex={-1}>
          <h2 className={heading}>تواصل معنا</h2>
          <ul className="grid gap-2 text-sm">
            <li>
              <a href="tel:+963112345678" className={link + ' inline-flex items-center gap-2'}>
                <FiPhone aria-hidden="true" />
                <bdi dir="ltr">+963 11 234 5678</bdi>
              </a>
            </li>
            <li>
              <a href="mailto:hello@namlia.com" className={link + ' inline-flex items-center gap-2'}>
                <FiMail aria-hidden="true" />
                <bdi dir="ltr">hello@namlia.com</bdi>
              </a>
            </li>
          </ul>
          <ul className="mt-4 flex gap-2">
            {socialLinks.map(({ label, Icon, href }) => (
              <li key={label}>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className={icon + ' transition-colors hover:bg-(--color-primary) hover:text-white'}>
                    <Icon aria-hidden="true" size={16} />
                  </a>
                ) : (
                  <span role="img" aria-label={label + '، الرابط لم يُضف بعد'} className={icon + ' opacity-55'}>
                    <Icon aria-hidden="true" size={16} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-(--color-divider-warm)">
<div className="container py-3 text-center text-sm">© {new Date().getFullYear()} نملية</div>      </div>
    </footer>
  )
}
