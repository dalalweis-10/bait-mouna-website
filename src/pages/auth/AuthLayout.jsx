import { useId } from 'react'
import { Link, useLocation } from 'react-router-dom'
import heroImage from '../../assets/HeroNamliah.jpg'

export default function AuthLayout({ title, subtitle, footerText, linkTo, linkText, children }) {
  const titleId = useId()
  const { state } = useLocation()

  return (
    <main dir="rtl" className="relative isolate grid min-h-svh place-items-center overflow-hidden bg-(--color-surface-warm-2) px-4 py-8 sm:px-8 sm:py-12">
      <img src={heroImage} alt="" className="pointer-events-none absolute inset-0 -z-20 size-full object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#211b14]/45" />

      <section aria-labelledby={titleId} className="w-full max-w-[27rem] rounded-[1.75rem] border border-white/60 bg-(--color-surface)/95 p-6 shadow-2xl backdrop-blur-md sm:p-9">
        <header className="mb-6 text-center">
          <h1 id={titleId} className="text-center text-3xl leading-tight text-(--color-primary-dark) sm:text-4xl">
          {title}
        </h1>
          {subtitle && <p className="mt-2 text-sm leading-relaxed">{subtitle}</p>}
        </header>

        <div className="[&_label]:font-semibold [&_input:not([type=checkbox])]:h-12 [&_input:not([type=checkbox])]:text-base [&_input:is([type=email],[type=tel])]:text-right [&_button[type=submit]]:min-h-12 [&_button[type=submit]]:font-bold [&_button[aria-label]]:grid [&_button[aria-label]]:size-8 [&_button[aria-label]]:place-items-center [&_button[aria-label]]:rounded-lg [&_button[aria-label]:hover]:bg-(--color-surface-warm-2)">
          {children}
        </div>

        <p className="mt-5 border-t border-(--color-border-soft) pt-3 text-center text-sm">
          {footerText}{' '}
          <Link to={linkTo} state={state} className="inline-flex min-h-11 items-center rounded-md px-2 font-bold text-(--color-primary-dark) underline decoration-(--color-border-soft) underline-offset-4 hover:decoration-current">
            {linkText}
          </Link>
        </p>
      </section>
    </main>
  )
}
